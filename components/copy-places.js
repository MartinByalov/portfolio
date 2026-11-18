// Copy places (lesson 3.3, section 4). The folder trip_files exists only on the laptop. The learner
// chooses where copies are kept (an archive on the same disk, a flash drive at home, an archive in
// the cloud, a Windows Backup on an external disk that stays connected to the laptop) and sees at
// once which of five incidents the folder survives. The goal is a set of copies that survives all
// five, and the reasons show why a copy in the wrong place does not protect.

import { TOTAL, fmtMB, esc } from './archive-data.js';

const PLACES = [
  { id: 'same', icon: 'fa-hard-drive', name: 'Архив на същия диск (C:)', desc: 'Записан в съседна папка на същия лаптоп.' },
  { id: 'usb', icon: 'fa-usb', brand: true, name: 'Външна флаш памет у дома', desc: 'Отделен носител, който се съхранява на сигурно място у дома.' },
  { id: 'cloud', icon: 'fa-cloud', name: 'Архив в облачно хранилище', desc: 'Копие, качено на защитен отдалечен сървър в интернет.' },
  { id: 'backup', icon: 'fa-clock-rotate-left', name: 'Външен диск в раницата (Windows Backup)', desc: 'Преносим диск, който носите постоянно заедно с лаптопа.' }
];

const INCIDENTS = [
  { id: 'delete', title: 'Случайно изтриване на папката', note: 'файловете са изтрити и кошчето (Recycle Bin) е изпразнено',
    survives: s => s.size > 0, why: s => s.size ? 'Наличието на което и да е резервно копие позволява бързо възстановяване при неволна човешка грешка.' : 'Нямате никакво резервно копие - изтритите файлове са загубени.' },
  { id: 'disk', title: 'Хардуерна повреда на диска на лаптопа', note: 'основният SSD/HDD диск дефектира и не може да бъде прочетен',
    survives: s => ['usb', 'cloud', 'backup'].some(k => s.has(k)), why: s => ['usb', 'cloud', 'backup'].some(k => s.has(k)) ? 'Данните са спасени, тъй като имате копие на друг физически носител или в облака.' : 'Архивът, записан на същия диск (C:), пропада заедно с повредения хардуер.' },
  { id: 'theft', title: 'Кражба или загуба на раницата с лаптопа', note: 'лаптопът изчезва заедно с всички носители в раницата',
    survives: s => ['usb', 'cloud'].some(k => s.has(k)), why: s => ['usb', 'cloud'].some(k => s.has(k)) ? 'Данните оцеляват, защото разполагате с копие на физически отделено място (у дома или в облака).' : 'Външният диск, който стои в същата раница, изчезва заедно с лаптопа!' },
  { id: 'overwrite', title: 'Погрешно презаписване на отчета', note: 'файлът report.docx е презаписан с празна версия',
    survives: s => s.size > 0, why: s => s.size ? 'Предварително създаденото резервно копие или историята на версиите позволява да върнете предишното състояние.' : 'Без резервно копие предишната версия на документа е безвъзвратно изгубена.' },
  { id: 'broken', title: 'Повреда на носителя за резервно копие', note: 'единствената флашка дефектира или архивният файл се оказва повреден',
    survives: s => s.size >= 2, why: s => s.size >= 2 ? 'Разполагате с поне две независими резервни копия и можете да възстановите данните от втория източник.' : 'Разчитате само на едно-единствено резервно копие - ако то се повреди, губите информацията.' }
];

export function render(comp) {
  const id = comp.id || 'copy-places';
  return `
    <section id="${esc(id)}" class="component il-card cp-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <p class="hr-q-label">Папката <code>trip_files</code> (${fmtMB(TOTAL)}) се намира на вашия лаптоп. Изберете къде ще съхранявате резервни копия:</p>
      <div class="cp-places">${PLACES.map(p => `<button type="button" class="cp-place" data-p="${p.id}" aria-pressed="false"><i class="${p.brand ? 'fab' : 'fas'} ${p.icon}" aria-hidden="true"></i><span class="cp-place-name">${esc(p.name)}</span><small>${esc(p.desc)}</small></button>`).join('')}</div>
      <div class="cp-scoreline"><span class="cp-count"></span></div>
      <ul class="cp-incidents">${INCIDENTS.map(i => `<li class="cp-inc" data-i="${i.id}"><span class="cp-mark" aria-hidden="true"></span><span class="cp-inc-text"><strong>${esc(i.title)}</strong><small>${esc(i.note)}</small><span class="cp-why"></span></span><span class="cp-state"></span></li>`).join('')}</ul>
      <div class="l31-actions"><button type="button" class="pc-btn cp-reset">Нов опит</button></div>
      <div class="pil-feedback cp-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'copy-places');
  if (!root) return;
  const chosen = new Set();
  const fb = root.querySelector('.cp-feedback');

  function paint() {
    root.querySelectorAll('.cp-place').forEach(b => { const on = chosen.has(b.dataset.p); b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on); });
    let ok = 0;
    root.querySelectorAll('.cp-inc').forEach(li => {
      const inc = INCIDENTS.find(x => x.id === li.dataset.i);
      const good = inc.survives(chosen);
      if (good) ok++;
      li.classList.toggle('is-ok', good); li.classList.toggle('is-bad', !good);
      li.querySelector('.cp-mark').innerHTML = `<i class="fas ${good ? 'fa-check' : 'fa-xmark'}"></i>`;
      li.querySelector('.cp-state').textContent = good ? 'защитени' : 'загуба';
      li.querySelector('.cp-why').textContent = inc.why(chosen);
    });
    root.querySelector('.cp-count').innerHTML = `Данните оцеляват при <strong>${ok} от ${INCIDENTS.length}</strong> рискови ситуации`;
    if (ok === INCIDENTS.length) {
      fb.className = 'pil-feedback cp-feedback ok';
      fb.innerHTML = `<strong>Резултат ${ok} от ${INCIDENTS.length}.</strong> Отлична стратегия за защита! Данните са надеждно защитени, когато поддържате поне две резервни копия на физически отделени места (например външен носител у дома и облачно хранилище).`;
    } else if (chosen.size) {
      fb.className = 'pil-feedback cp-feedback bad';
      fb.innerHTML = '<strong>Все още има уязвими сценарии.</strong> Проверете при кои инциденти данните се губят и комбинирайте независими места за съхранение.';
    } else { fb.className = 'pil-feedback cp-feedback'; fb.innerHTML = ''; }
  }

  root.addEventListener('click', e => {
    const p = e.target.closest('.cp-place');
    if (p) { const k = p.dataset.p; if (chosen.has(k)) chosen.delete(k); else chosen.add(k); paint(); return; }
    if (e.target.closest('.cp-reset')) { chosen.clear(); paint(); }
  });

  paint();
}
