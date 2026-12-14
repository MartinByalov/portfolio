// Compression lab (lesson 3.3, section 2): interactive canvas PNG vs lossy JPEG encoder with lens zoom and text compression

import { esc, fmtKB, bar, dots } from './archive-data.js';

const W = 480, H = 320;
const REGIONS = [
  { id: 'sign', label: 'Табела (дребен текст)', x: 316, y: 236 },
  { id: 'sky', label: 'Слънце (рязък ръб)', x: 338, y: 28 },
  { id: 'trees', label: 'Дървета (текстура)', x: 150, y: 214 }
];
const LW = 60, LH = 40, ZOOM = 4;

const TEXT_LEVELS = [
  { t: 'Среща в 14:30 пред музея. Вземете лична карта и 20 евро.', note: 'Пълен оригинал - всички знаци са запазени точно.' },
  { t: 'Срща в 14:30 прд мзея. Вземте лчна крта и 20 евро.', note: 'Липсват отделни гласни букви, но съобщението все още се разчита.' },
  { t: 'Срщ в 14:30 прд мз. Вздт лчн крт и 20 вр.', note: 'Значителна загуба на символи - смисълът може само да се гадае.' },
  { t: 'Срщ в прд мз Вздт лчн крт и вр', note: 'Критична загуба - часът и сумата са изтрити напълно!' },
  { t: 'Ср в п м В л к и в', note: 'Информацията е унищожена и не може да бъде възстановена.' }
];

const CASES = [
  { id: 'photo', title: 'Фотография за публикуване в училищния уебсайт', answer: 'lossy', yes: 'Правилно! При снимки в уеб минималната загуба на цветови нюанси е незабележима за окото, а малкият размер ускорява зареждането на страницата.', no: 'При уеб фотографии не е необходим голям файл без загуба - компресията със загуба (JPEG) намалява обема многократно без видима разлика.' },
  { id: 'scan', title: 'Сканиран документ със ситни числа и таблици', answer: 'lossless', yes: 'Правилно! Ситните цифри и острите контури на буквите трябва да останат напълно ясни, без артефакти и размазване.', no: 'Компресията със загуба размазва острите граници на текста и прави ситните цифри трудни за разчитане.' },
  { id: 'docs', title: 'Архивиране на текстови документи и таблици (Word, Excel)', answer: 'lossless', yes: 'Правилно! При документи и таблици не може да се губи нито един символ, цифра или формула.', no: 'Недопустимо! Дори един променен или изгубен знак би повредил съдържанието или структурата на документа.' },
  { id: 'program', title: 'Архивиране на инсталационен файл на програма (.exe)', answer: 'lossless', yes: 'Правилно! Изпълнимият програмен код изисква 100 % точно възстановяване на всеки бит.', no: 'Недопустимо! Промяната дори на един байт в машинния код ще направи програмата неизползваема.' }
];

function rng(seed: any) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export function draw(ctx: any) {
  const r = rng(7);
  let g = ctx.createLinearGradient(0, 0, 0, H * 0.7);
  g.addColorStop(0, '#6fa8e0'); g.addColorStop(1, '#e6f3ff');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(390, 70, 30, 0, Math.PI * 2); ctx.fill();
  const layer = (base: any, amp: any, col: any, step: any) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W + step; x += step) ctx.lineTo(x, base - r() * amp);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  };
  layer(170, 70, '#7d93aa', 38); layer(200, 60, '#5d7a6a', 30);
  ctx.fillStyle = '#3f6b3a'; ctx.fillRect(0, 230, W, H - 230);
  for (let i = 0; i < 2200; i++) {
    const x = r() * W, y = 220 + r() * (H - 220), v = 70 + Math.floor(r() * 110);
    ctx.fillStyle = `rgb(${30 + Math.floor(r() * 40)},${v},${40 + Math.floor(r() * 30)})`; ctx.fillRect(x, y, 2, 2);
  }
  for (let i = 0; i < 70; i++) {
    const x = r() * W, y = 205 + r() * 100, s = 10 + r() * 22;
    ctx.fillStyle = `rgb(20,${90 + Math.floor(r() * 80)},40)`;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s / 2, y + s); ctx.lineTo(x + s / 2, y + s); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#f5f1e4'; ctx.fillRect(306, 232, 150, 66);
  ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 1; ctx.strokeRect(306.5, 232.5, 149, 65);
  ctx.fillStyle = '#1b1b1b'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('РИЛА 2026', 316, 252);
  ctx.font = '10px sans-serif'; ctx.fillText('7 езера 3 ч. 20 мин', 316, 268); ctx.fillText('Хижа 1,2 км  09:45', 316, 282);
}

export function render(comp: ComponentData) {
  const id = comp.id || 'compression-lab';
  return `
    <div id="${esc(id)}" class="cl-wrap">
    <section class="component il-card it32 sbx ar-box cl-card">
      ${comp.lead ? `<p class="sbx-intro">${esc(comp.lead)}</p>` : ''}
      <div class="cl-tabs" role="tablist">
        <button type="button" role="tab" class="sbx-btn sbx-switch cl-tab active" data-tab="img" aria-selected="true"><i class="fas fa-image" aria-hidden="true"></i> Снимка</button>
        <button type="button" role="tab" class="sbx-btn sbx-switch cl-tab" data-tab="txt" aria-selected="false"><i class="fas fa-font" aria-hidden="true"></i> Текст</button>
      </div>
      <div class="cl-pane" data-pane="img">
        <div class="cl-controls">
          <div class="cl-ctl"><p class="hr-q-label">Вид компресия</p>
            <div class="cl-row" role="group" aria-label="Вид компресия">
              <button type="button" class="sbx-btn sbx-switch cl-fmt" data-v="png" aria-pressed="false">PNG - без загуба</button>
              <button type="button" class="sbx-btn sbx-switch cl-fmt" data-v="jpeg" aria-pressed="true">JPEG - със загуба</button></div></div>
          <div class="cl-ctl"><label class="hr-q-label" for="${esc(id)}-q">Качество: <strong class="cl-qv">60</strong> %</label>
            <input type="range" id="${esc(id)}-q" class="cl-q" min="5" max="100" step="5" value="60"></div>
        </div>
        <div class="sbx-screen cl-screen">${bar('Оригинал и след компресия')}<div class="cl-screen-body">
        <div class="cl-views">
          <figure class="cl-fig"><figcaption>Оригинал</figcaption><canvas class="cl-orig" width="${W}" height="${H}" aria-label="Оригинална картина"></canvas></figure>
          <figure class="cl-fig"><figcaption>След компресия</figcaption><canvas class="cl-res" width="${W}" height="${H}" aria-label="Картина след компресия"></canvas></figure>
        </div>
        </div></div>
        <div class="sbx-panel cl-lens"><div class="sbx-titlebar">${dots}<span class="sbx-wintitle">Лупа: увеличена област</span></div><div class="sbx-panel-body">
          <div class="cl-row" role="group" aria-label="Област за увеличение">${REGIONS.map((r, i) => `<button type="button" class="sbx-btn sbx-switch cl-reg${i === 0 ? ' active' : ''}" data-v="${r.id}" aria-pressed="${i === 0}">${esc(r.label)}</button>`).join('')}</div>
          <div class="cl-lens-views">
            <figure class="cl-fig"><figcaption>Оригинал</figcaption><canvas class="cl-lo" width="${LW * ZOOM}" height="${LH * ZOOM}"></canvas></figure>
            <figure class="cl-fig"><figcaption>След компресия</figcaption><canvas class="cl-lr" width="${LW * ZOOM}" height="${LH * ZOOM}"></canvas></figure>
          </div>
        </div></div>
        <div class="cl-stats" aria-live="polite">
          <div class="cl-stat"><span>Размер</span><strong class="cl-size">-</strong><small class="cl-ratio"></small></div>
          <div class="cl-stat"><span>Различни пиксели</span><strong class="cl-diff">-</strong><small class="cl-diffp"></small></div>
          <div class="cl-stat"><span>Най-голяма разлика в цвят</span><strong class="cl-max">-</strong><small>от 255</small></div>
        </div>
      </div>
      <div class="cl-pane" data-pane="txt" hidden>
        <div class="cl-ctl"><label class="hr-q-label" for="${esc(id)}-t">Степен на премахване на знаци: ниво <strong class="cl-tv">0</strong> от ${TEXT_LEVELS.length - 1}</label>
          <input type="range" id="${esc(id)}-t" class="cl-t" min="0" max="${TEXT_LEVELS.length - 1}" step="1" value="0"></div>
        <div class="cl-text-grid">
          <div class="cl-text-box"><span class="cl-text-tag">Оригинал</span><p class="cl-text-orig"></p></div>
          <div class="cl-text-box is-res"><span class="cl-text-tag">При загуба на данни</span><p class="cl-text-res"></p><p class="l31-muted cl-text-note"></p></div>
        </div>
        <ul class="cl-text-check"></ul>
      </div>
      <div class="l31-actions"><button type="button" class="sbx-btn sbx-act cl-reset">Нов опит</button></div>
    </section>
    <section class="component il-card cl-task">
      <h3>Кой вид компресия е подходящ?</h3>
      <div class="cl-cases">
        <div class="cl-case-list">${CASES.map(c => `
          <div class="cl-case" data-case="${c.id}">
            <span class="cl-case-title">${esc(c.title)}</span>
            <span class="cl-row" role="group" aria-label="Вид компресия"><button type="button" class="sbx-btn sbx-switch cl-pick" data-v="lossless" aria-pressed="false">Без загуба (Lossless)</button><button type="button" class="sbx-btn sbx-switch cl-pick" data-v="lossy" aria-pressed="false">Със загуба (Lossy)</button></span>
            <span class="cl-case-fb"></span>
          </div>`).join('')}</div>
        <p class="cl-score l31-muted"></p>
      </div>
      <div class="l31-actions"><button type="button" class="sbx-btn sbx-act cl-case-reset">Нов опит</button></div>
    </section>
    </div>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'compression-lab')!;
  if (!root) return;
  const $ = <E extends HTMLElement = HTMLElement>(sel: any) => root.querySelector<E>(sel);
  const orig = $<HTMLCanvasElement>('.cl-orig'), res = $<HTMLCanvasElement>('.cl-res');
  const ctxO = orig!.getContext('2d')!, ctxR = res!.getContext('2d')!;
  const lo = $<HTMLCanvasElement>('.cl-lo')!.getContext('2d'), lr = $<HTMLCanvasElement>('.cl-lr')!.getContext('2d');
  const work = document.createElement('canvas'); work.width = W; work.height = H;
  const wctx = work.getContext('2d')!;
  let fmt = 'jpeg', q = 60, region = REGIONS[0], origData: any = null, seq = 0, picks: Record<string, any> = {};

  draw(ctxO);
  try { origData = ctxO.getImageData(0, 0, W, H); } catch (e) { origData = null; }

  function lens(ctx: any, src: HTMLCanvasElement | null) {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, LW * ZOOM, LH * ZOOM);
    if (src) ctx.drawImage(src, region.x, region.y, LW, LH, 0, 0, LW * ZOOM, LH * ZOOM);
  }

  function stats(blob: any, imgData: any) {
    const raw = W * H * 3;
    $('.cl-size')!.textContent = fmtKB(blob.size);
    $('.cl-ratio')!.textContent = blob.size < raw ? `${(raw / blob.size).toFixed(1)} пъти по-малък от ${fmtKB(raw)}` : 'без намаляване спрямо суровия обем';
    if (!imgData || !origData) { $('.cl-diff')!.textContent = '-'; $('.cl-diffp')!.textContent = ''; $('.cl-max')!.textContent = '-'; return; }
    let diff = 0, max = 0;
    const a = origData.data, b = imgData.data;
    for (let i = 0; i < a.length; i += 4) {
      const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
      if (d > 0) diff++;
      if (d > max) max = d;
    }
    const total = W * H;
    $('.cl-diff')!.textContent = diff.toLocaleString('bg-BG');
    $('.cl-diffp')!.textContent = `${(100 * diff / total).toFixed(1)} % от пикселите`;
    $('.cl-max')!.textContent = String(max);
    $('.cl-stats')!.classList.toggle('is-lossless', diff === 0);
    $('.cl-stats')!.classList.toggle('is-lossy', diff > 0);
  }

  function encode() {
    const my = ++seq;
    const type = fmt === 'png' ? 'image/png' : 'image/jpeg';
    root.querySelector<HTMLInputElement>('.cl-q')!.disabled = fmt === 'png';
    orig!.toBlob(blob => {
      if (!blob || my !== seq) return;
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        if (my !== seq) { URL.revokeObjectURL(url); return; }
        ctxR.clearRect(0, 0, W, H); ctxR.drawImage(img, 0, 0);
        wctx.clearRect(0, 0, W, H); wctx.drawImage(img, 0, 0);
        let data = null;
        try { data = wctx.getImageData(0, 0, W, H); } catch (e) { data = null; }
        stats(blob, data);
        lens(lo, orig); lens(lr, res);
        URL.revokeObjectURL(url);
      };
      img.onerror = () => URL.revokeObjectURL(url);
      img.src = url;
    }, type, fmt === 'png' ? undefined : q / 100);
  }

  function paintText() {
    const lv = Number($<HTMLInputElement>('.cl-t')!.value);
    const L = TEXT_LEVELS[lv];
    $('.cl-tv')!.textContent = String(lv);
    $('.cl-text-orig')!.textContent = TEXT_LEVELS[0].t;
    $('.cl-text-res')!.textContent = L.t;
    $('.cl-text-note')!.textContent = L.note;
    const saved = Math.round(100 * (1 - L.t.length / TEXT_LEVELS[0].t.length));
    $('.cl-text-check')!.innerHTML = `
      <li>Текстът е по-къс с <strong>${saved} %</strong>.</li>
      <li class="${L.t.includes('14:30') ? 'l31-ok' : 'l31-no'}">Часът „14:30“ ${L.t.includes('14:30') ? 'е запазен' : 'е загубен'}.</li>
      <li class="${L.t.includes('20') ? 'l31-ok' : 'l31-no'}">Сумата „20 евро“ ${L.t.includes('20') ? 'е запазена' : 'е загубена'}.</li>
      <li class="${lv === 0 ? 'l31-ok' : 'l31-no'}">Може ли оригиналът да се възстанови точно? <strong>${lv === 0 ? 'Да' : 'Не'}</strong>.</li>`;
  }

  function paintCases() {
    let done = 0, ok = 0;
    root.querySelectorAll<HTMLElement>('.cl-case').forEach(el => {
      const c = CASES.find(x => x.id === el.dataset.case);
      const p = picks[c!.id];
      el.querySelectorAll<HTMLElement>('.cl-pick').forEach(b => { b.setAttribute('aria-pressed', String(p === b.dataset.v)); b.classList.toggle('active', p === b.dataset.v); });
      const fbEl = el.querySelector<HTMLElement>('.cl-case-fb')!;
      if (p) { done++; const good = p === c!.answer; if (good) ok++; fbEl.className = 'cl-case-fb ' + (good ? 'l31-ok' : 'l31-no'); fbEl.textContent = good ? c!.yes : c!.no; el.classList.toggle('is-right', good); el.classList.toggle('is-wrong', !good); }
      else { fbEl.textContent = ''; el.classList.remove('is-right', 'is-wrong'); }
    });
    $('.cl-score')!.innerHTML = done === CASES.length ? `<strong>Резултат ${ok} от ${CASES.length}.</strong> Компресия със загуба (Lossy) избираме за мултимедия, когато малката промяна в детайлите е незабележима. Компресия без загуба (Lossless) е задължителна за документи, таблици и програми.` : '';
  }

  function paintFmt() {
    root.querySelectorAll<HTMLElement>('.cl-fmt').forEach(b => { const on = b.dataset.v === fmt; b.setAttribute('aria-pressed', String(on)); b.classList.toggle('active', on); });
  }

  root.addEventListener('click', e => {
    const tab = (e.target as Element).closest<HTMLElement>('.cl-tab');
    if (tab) {
      root.querySelectorAll<HTMLElement>('.cl-tab').forEach(t => { const on = t === tab; t.classList.toggle('active', on); t.setAttribute('aria-selected', String(on)); });
      root.querySelectorAll<HTMLElement>('.cl-pane').forEach(p => { p.hidden = p.dataset.pane !== tab.dataset.tab; });
      return;
    }
    const f = (e.target as Element).closest<HTMLElement>('.cl-fmt');
    if (f) { fmt = f.dataset.v!; paintFmt(); encode(); return; }
    const r = (e.target as Element).closest<HTMLElement>('.cl-reg');
    if (r) {
      region = REGIONS.find(x => x.id === r.dataset.v)!;
      root.querySelectorAll<HTMLElement>('.cl-reg').forEach(b => { b.setAttribute('aria-pressed', String(b === r)); b.classList.toggle('active', b === r); });
      lens(lo, orig); lens(lr, res); return;
    }
    const p = (e.target as Element).closest<HTMLElement>('.cl-pick');
    if (p) { picks[p.closest<HTMLElement>('.cl-case')!.dataset.case!] = p.dataset.v; paintCases(); return; }
    if ((e.target as Element).closest<HTMLElement>('.cl-reset')) {
      fmt = 'jpeg'; q = 60; $<HTMLInputElement>('.cl-q')!.value = '60'; $('.cl-qv')!.textContent = '60'; $<HTMLInputElement>('.cl-t')!.value = '0';
      region = REGIONS[0]; root.querySelectorAll<HTMLElement>('.cl-reg').forEach((b, i) => { b.setAttribute('aria-pressed', String(i === 0)); b.classList.toggle('active', i === 0); });
      paintFmt(); paintText(); encode(); return;
    }
    if ((e.target as Element).closest<HTMLElement>('.cl-case-reset')) { picks = {}; paintCases(); }
  });
  root.addEventListener('input', e => {
    if ((e.target as HTMLInputElement).classList.contains('cl-q')) { q = Number((e.target as HTMLInputElement).value); $('.cl-qv')!.textContent = String(q); encode(); }
    if ((e.target as HTMLInputElement).classList.contains('cl-t')) paintText();
  });

  paintFmt(); paintText(); paintCases(); encode();
}
