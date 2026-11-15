// Copy places (lesson 3.3, section 4). The folder trip_files exists only on the laptop. The learner
// chooses where copies are kept (an archive on the same disk, a flash drive at home, an archive in
// the cloud, a Windows Backup on an external disk that stays connected to the laptop) and sees at
// once which of five incidents the folder survives. The goal is a set of copies that survives all
// five, and the reasons show why a copy in the wrong place does not protect.

import { TOTAL, fmtMB, esc } from './archive-data.js';

const PLACES = [
  { id: 'same', icon: 'fa-hard-drive', name: 'Архив на същия диск', desc: 'В друга папка на C: на лаптопа.' },
  { id: 'usb', icon: 'fa-usb', brand: true, name: 'Флашка у дома', desc: 'Архив на флашка, която стои у дома.' },
  { id: 'cloud', icon: 'fa-cloud', name: 'Архив в облака', desc: 'Архив, качен в облачно хранилище.' },
  { id: 'backup', icon: 'fa-clock-rotate-left', name: 'Backup на Windows', desc: 'Външен диск, свързан с лаптопа в раницата.' }
];

const INCIDENTS = [
  { id: 'delete', title: 'Папката е изтрита случайно', note: 'и кошчето е изпразнено',
    survives: s => s.size > 0, why: s => s.size ? 'Всяко копие помага срещу грешка на човек.' : 'Няма копие. Изтритото е изгубено.' },
  { id: 'disk', title: 'Дискът на лаптопа се поврежда', note: 'лаптопът не стартира',
    survives: s => ['usb', 'cloud', 'backup'].some(k => s.has(k)), why: s => ['usb', 'cloud', 'backup'].some(k => s.has(k)) ? 'Има копие извън повредения диск.' : 'Архивът на същия диск е повреден заедно с оригинала.' },
  { id: 'theft', title: 'Лаптопът е откраднат', note: 'заедно с раницата и свързания в нея външен диск',
    survives: s => ['usb', 'cloud'].some(k => s.has(k)), why: s => ['usb', 'cloud'].some(k => s.has(k)) ? 'Копието е на място, до което крадецът не стига.' : 'Копията на диска и на свързания диск са изчезнали с лаптопа.' },
  { id: 'overwrite', title: 'Отчетът е презаписан по грешка', note: 'със стара или празна версия',
    survives: s => s.size > 0, why: s => s.size ? 'Копие, направено по-рано, пази старата версия.' : 'Няма по-ранно копие. Версията е изгубена.' },
  { id: 'broken', title: 'Копието, което ползвате, не се отваря', note: 'флашката е износена или архивът е повреден',
    survives: s => s.size >= 2, why: s => s.size >= 2 ? 'Има и второ копие, на което да разчитате.' : 'Копието е само едно и вече не работи. Затова архивите се тестват и копията са поне две.' }
];

export function render(comp) {
  const id = comp.id || 'copy-places';
  return `
    <section id="${esc(id)}" class="component il-card cp-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <p class="hr-q-label">Папката <code>trip_files</code> (${fmtMB(TOTAL)}) е само на лаптопа. Къде ще пазите копия?</p>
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
      li.querySelector('.cp-state').textContent = good ? 'оцелява' : 'губи се';
      li.querySelector('.cp-why').textContent = inc.why(chosen);
    });
    root.querySelector('.cp-count').innerHTML = `Оцелява при <strong>${ok} от ${INCIDENTS.length}</strong> повреди`;
    if (ok === INCIDENTS.length) {
      fb.className = 'pil-feedback cp-feedback ok';
      fb.innerHTML = `<strong>Резултат ${ok} от ${INCIDENTS.length}.</strong> Копията са на различни места и са поне две.`;
    } else if (chosen.size) {
      fb.className = 'pil-feedback cp-feedback bad';
      fb.innerHTML = '<strong>Още не е достатъчно.</strong> Вижте къде се губи информацията.';
    } else { fb.className = 'pil-feedback cp-feedback'; fb.innerHTML = ''; }
  }

  root.addEventListener('click', e => {
    const p = e.target.closest('.cp-place');
    if (p) { const k = p.dataset.p; if (chosen.has(k)) chosen.delete(k); else chosen.add(k); paint(); return; }
    if (e.target.closest('.cp-reset')) { chosen.clear(); paint(); }
  });

  paint();
}
