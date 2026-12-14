// Help search diary (lesson 3.2, section 5): one row per task; contract { id, title, lead }

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const KEY = 'it-8-3-2-help-log';

const ITEMS = [
  { id: 'table', name: 'Таблица', what: 'график като таблица 3 × 4',
    note: 'Изскачащата подсказка (ScreenTip) при задържане на курсора върху бутона Table (Insert -> Table) веднага показва неговата роля, без да прекъсвате работата си.' },
  { id: 'color', name: 'Цвят на фона', what: 'фонов цвят на страницата',
    note: 'Полето Search (Alt + Q) намира командата директно по ключова дума („page color“ или „цвят на страницата“): Design -> Page Color.' },
  { id: 'dropcap', name: 'Буквица', what: 'уголемена първа буква',
    note: 'Когато не знаете точния термин за даден ефект, видеоурок или вграденото обучение (Show Training) помагат да видите действието и да научите названието на командата - Drop Cap (Insert -> Drop Cap).' },
  { id: 'password', name: 'Парола за защита', what: 'парола при отваряне на файла',
    note: 'Клавишът F1 отваря панела за помощ. Защитата с парола се задава от File -> Info -> Protect Document -> Encrypt with Password.' }
];

const SELF = [['none', 'не опитах'], ['short', 'до 1 минута'], ['mid', '1 - 3 минути'], ['long', 'над 3 минути']];

const ROUTES = [
  ['self', 'Никой - намерих сам'],
  ['tip', 'Подсказка (ScreenTip)'],
  ['search', 'Поле Search (Alt + Q)'],
  ['f1', 'Панел Help (F1)'],
  ['training', 'Самоучител (Show Training)'],
  ['site', 'Официален сайт'],
  ['video', 'Видеоурок'],
  ['ai', 'AI асистент'],
  ['peer', 'Съученик'],
  ['teacher', 'Учител']
];

const RESULT = [['ok', 'Успях'], ['fail', 'Затрудних се']];

export function render(comp: ComponentData) {
  const id = comp.id || 'help-route-log';
  const select = (field: 'self' | 'route' | 'result', label: string, options: string[][]) =>
    `<select class="hd-select" data-f="${field}" aria-label="${label}"><option value="">${{ self: 'време', route: 'източник', result: 'резултат' }[field]}</option>${options.map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join('')}</select>`;
  return `
    <section id="${esc(id)}" class="component il-card it32 hd">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="hd-grid">
        <div class="hd-row hd-head" aria-hidden="true"><span>Задача</span><span>Опитах сам</span><span>Помогна ми</span><span>Резултат</span></div>
        ${ITEMS.map(it => `<div class="hd-row" data-item="${it.id}">
          <span class="hd-task"><strong>${esc(it.name)}</strong><small>${esc(it.what)}</small></span>
          ${select('self', `${it.name}: колко време опитах сам`, SELF)}
          ${select('route', `${it.name}: кой източник помогна`, ROUTES)}
          ${select('result', `${it.name}: резултат`, RESULT)}
        </div>`).join('')}
      </div>
      <div class="hd-note" aria-live="polite" hidden></div>
      <div class="hd-foot"><span class="hd-count"></span><button type="button" class="pc-btn hd-reset">Изчисти дневника</button></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'help-route-log');
  if (!root) return;
  const note = root.querySelector<HTMLElement>('.hd-note')!;
  let log: Record<string, any> = {};
  try { log = JSON.parse(localStorage.getItem(KEY) || '{}').log || {}; } catch (e) { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ log })); } catch (e) { /* storage unavailable */ } };

  const value = (e: any, f: string) => (!e ? '' : f === 'route' ? (e.routes || []).slice(-1)[0] || '' : e[f] || '');
  const complete = (e: any) => ['self', 'route', 'result'].every(f => value(e, f));

  function tips(item: any, e: any) {
    const route = value(e, 'route');
    const lines = [];
    if (e.self === 'none' && route !== 'self') lines.push('Потърсихте помощ веднага. Краткият самостоятелен опит (1 - 2 минути) често води до решението и помага да формулирате точната ключова дума.');
    if (e.self === 'long' && e.result === 'fail') lines.push('Над 3 минути без резултат - използвайте вграденото търсене или помощната система по-рано.');
    if (route === 'teacher' || route === 'peer') lines.push('Преди да се обърнете към човек, проверете вградените подсказки и търсачката - те са винаги под ръка и са за вашата версия.');
    if (route === 'ai') lines.push('AI асистентът често описва менюта от по-стари версии - сверявайте стъпките в самата програма.');
    lines.push(item.note);
    return lines;
  }

  function paint(changed?: string) {
    root!.querySelectorAll<HTMLElement>('.hd-row[data-item]').forEach(row => {
      const e = log[row.dataset.item!];
      row.querySelectorAll<HTMLSelectElement>('select').forEach(sel => { sel.value = value(e, sel.dataset.f!); });
      row.classList.toggle('is-done', complete(e));
    });
    const done = ITEMS.filter(it => complete(log[it.id])).length;
    root!.querySelector('.hd-count')!.textContent = `Попълнени задачи: ${done} от ${ITEMS.length}`;
    const item = ITEMS.find(it => it.id === changed);
    const show = !!item && complete(log[item.id]);
    note.hidden = !show;
    note.innerHTML = show ? `<strong>${esc(item!.name)}</strong>${tips(item, log[item!.id]).map(l => `<p>${esc(l)}</p>`).join('')}` : '';
  }

  root.addEventListener('change', ev => {
    const sel = (ev.target as Element).closest<HTMLSelectElement>('.hd-select');
    if (!sel) return;
    const id = sel.closest<HTMLElement>('.hd-row')!.dataset.item!;
    const e = (log[id] = log[id] || { self: null, routes: [], result: null });
    if (sel.dataset.f === 'route') e.routes = sel.value ? [sel.value] : [];
    else e[sel.dataset.f!] = sel.value || null;
    save();
    paint(id);
  });
  root.addEventListener('click', ev => {
    if (!(ev.target as Element).closest('.hd-reset')) return;
    log = {};
    save();
    paint();
  });

  paint();
}
