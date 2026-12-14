// Copy places (lesson 3.3, section 4): choose backup locations and test survival across five failure incidents

import { TOTAL, fmtMB, esc, bar, rich, score, showScore } from './archive-data.js';

const PLACES = [
  { id: 'same', icon: 'fa-hard-drive', name: 'Архив на същия диск (C:)', desc: 'Записан в съседна папка на същия лаптоп.' },
  { id: 'usb', icon: 'fa-usb', brand: true, name: 'Външна флаш памет у дома', desc: 'Отделен носител, който се съхранява на сигурно място у дома.' },
  { id: 'cloud', icon: 'fa-cloud', name: 'Архив в облачно хранилище', desc: 'Копие, качено на защитен отдалечен сървър в интернет.' },
  { id: 'backup', icon: 'fa-clock-rotate-left', name: 'Външен диск в раницата (Windows Backup)', desc: 'Преносим диск, който носите постоянно заедно с лаптопа.' }
];

const INCIDENTS = [
  { id: 'delete', title: 'Случайно изтриване на папката', note: 'файловете са изтрити и кошчето (Recycle Bin) е изпразнено',
    survives: (s: any) => s.size > 0, why: (s: any) => s.size ? 'Наличието на което и да е резервно копие позволява бързо възстановяване при неволна човешка грешка.' : 'Нямате никакво резервно копие - изтритите файлове са загубени.' },
  { id: 'disk', title: 'Хардуерна повреда на диска на лаптопа', note: 'основният SSD/HDD диск дефектира и не може да бъде прочетен',
    survives: (s: any) => ['usb', 'cloud', 'backup'].some(k => s.has(k)), why: (s: any) => ['usb', 'cloud', 'backup'].some(k => s.has(k)) ? 'Данните са спасени, тъй като имате копие на друг физически носител или в облака.' : 'Архивът, записан на същия диск (C:), пропада заедно с повредения хардуер.' },
  { id: 'theft', title: 'Кражба или загуба на раницата с лаптопа', note: 'лаптопът изчезва заедно с всички носители в раницата',
    survives: (s: any) => ['usb', 'cloud'].some(k => s.has(k)), why: (s: any) => ['usb', 'cloud'].some(k => s.has(k)) ? 'Данните оцеляват, защото разполагате с копие на физически отделено място (у дома или в облака).' : 'Външният диск, който стои в същата раница, изчезва заедно с лаптопа!' },
  { id: 'overwrite', title: 'Погрешно презаписване на отчета', note: 'файлът report.docx е презаписан с празна версия',
    survives: (s: any) => s.size > 0, why: (s: any) => s.size ? 'Предварително създаденото резервно копие или историята на версиите позволява да върнете предишното състояние.' : 'Без резервно копие предишната версия на документа е безвъзвратно изгубена.' },
  { id: 'broken', title: 'Повреда на носителя за резервно копие', note: 'единствената флашка дефектира или архивният файл се оказва повреден',
    survives: (s: any) => s.size >= 2, why: (s: any) => s.size >= 2 ? 'Разполагате с поне две независими резервни копия и можете да възстановите данните от втория източник.' : 'Разчитате само на едно-единствено резервно копие - ако то се повреди, губите информацията.' }
];

// A hidden copy of each row holds both answers, so a click never changes the size and the visible text stays centred
const head = (i: typeof INCIDENTS[number]) => `<strong>${esc(i.title)}</strong><small>${rich(i.note)}</small>`;
const ALL = new Set(PLACES.map(p => p.id));

export function render(comp: ComponentData) {
  const id = comp.id || 'copy-places';
  return `
    <section id="${esc(id)}" class="component il-card it32 sbx ar-box cp-card">
      <p class="sbx-intro">Папката <strong>trip_files</strong> (${fmtMB(TOTAL)}) е на вашия лаптоп. Изберете къде да пазите копия и вижте при кои инциденти данните оцеляват.</p>
      <div class="cp-places">${PLACES.map(p => `<button type="button" class="cp-place" data-p="${p.id}" aria-pressed="false"><i class="${p.brand ? 'fab' : 'fas'} ${p.icon}" aria-hidden="true"></i><span class="cp-place-name">${esc(p.name)}</span><small>${esc(p.desc)}</small></button>`).join('')}</div>
      <div class="sbx-panel">${bar(esc(comp.title || ''), score('Оцеляват'))}<div class="sbx-panel-body">
      <ul class="cp-incidents">${INCIDENTS.map(i => `<li class="cp-inc" data-i="${i.id}"><span class="cp-mark" aria-hidden="true"></span><span class="cp-inc-text"><span class="cp-size" aria-hidden="true">${head(i)}<span class="cp-why"><span>${rich(i.why(new Set()))}</span><span>${rich(i.why(ALL))}</span></span></span><span class="cp-live">${head(i)}<span class="cp-why"></span></span></span><span class="cp-state"></span></li>`).join('')}</ul>
      </div></div>
      <div class="l31-actions"><button type="button" class="sbx-btn sbx-act cp-reset">Нов опит</button></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'copy-places')!;
  if (!root) return;
  const chosen = new Set();

  function paint() {
    root.querySelectorAll<HTMLElement>('.cp-place').forEach(b => { const on = chosen.has(b.dataset.p); b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on); });
    let ok = 0;
    root.querySelectorAll<HTMLElement>('.cp-inc').forEach(li => {
      const inc = INCIDENTS.find(x => x.id === li.dataset.i);
      const good = inc!.survives(chosen);
      if (good) ok++;
      const judged = chosen.size > 0;
      li.classList.toggle('is-ok', judged && good); li.classList.toggle('is-bad', judged && !good);
      li.querySelector<HTMLElement>('.cp-mark')!.innerHTML = judged ? `<i class="fas ${good ? 'fa-check' : 'fa-xmark'}"></i>` : '';
      li.querySelector<HTMLElement>('.cp-state')!.textContent = !judged ? '' : good ? 'защитени' : 'загуба';
      li.querySelector<HTMLElement>('.cp-live .cp-why')!.innerHTML = judged ? rich(inc!.why(chosen)) : '';
    });
    showScore(root, ok, INCIDENTS.length, ok === INCIDENTS.length);
    if (!chosen.size) root.querySelector<HTMLElement>('.ar-score')!.style.visibility = 'hidden';
  }

  root.addEventListener('click', e => {
    const p = (e.target as Element).closest<HTMLElement>('.cp-place');
    if (p) { const k = p.dataset.p; if (chosen.has(k)) chosen.delete(k); else chosen.add(k); paint(); return; }
    if ((e.target as Element).closest<HTMLElement>('.cp-reset')) { chosen.clear(); paint(); }
  });

  paint();
}
