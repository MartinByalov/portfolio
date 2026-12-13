// mobile-permissions-auditor: permission auditing, risk score calculation, and sandbox inspector

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'comp-perms-auditor-' + Math.random().toString(36).substr(2, 9);
  const title = comp.title || '';

  const apps = [
    {
      id: 'torch',
      name: 'Super Bright Torch (Безплатно фенерче)',
      category: 'Инструменти',
      initialScore: 90,
      initialLevel: 'danger',
      description: 'Популярно безплатно фенерче, изтеглено от неофициален магазин или съмнителен уебсайт.',
      permissions: [
        { id: 'cam', name: 'Камера / LED светкавица', risk: 0, defaultChecked: true, legit: true, note: 'Свързано с основната функция, защото светлинният диод е част от камерата. В новите версии на Android фенерчето може да работи и без това разрешение.' },
        { id: 'contacts', name: 'Списък с телефонни контакти', risk: 30, defaultChecked: true, legit: false, note: 'Недопустимо! Фенерчето няма никаква нужда да чете телефонните номера на приятелите ви.' },
        { id: 'sms', name: 'Изпращане и четене на SMS', risk: 35, defaultChecked: true, legit: false, note: 'Критична заплаха! Може да изпраща скрити платени съобщения или да краде банкови кодове.' },
        { id: 'loc', name: 'Точно GPS местоположение', risk: 15, defaultChecked: true, legit: false, note: 'Неоправдано! Използва се за агресивно таргетиране на гео-реклами.' },
        { id: 'mic', name: 'Запис на звук с микрофон', risk: 30, defaultChecked: true, legit: false, note: 'Критична опасност от подслушване (Spyware)!' }
      ]
    },
    {
      id: 'photofx',
      name: 'PhotoFX Studio (Фоторедактор)',
      category: 'Фотография и видео',
      initialScore: 55,
      initialLevel: 'warning',
      description: 'Приложение за добавяне на ефекти, филтри и рамки към направените снимки.',
      permissions: [
        { id: 'storage', name: 'Достъп до снимки и медийни файлове', risk: 0, defaultChecked: true, legit: true, note: 'Легитимно: задължително за зареждане и запазване на редактираните снимки.' },
        { id: 'camera', name: 'Камера', risk: 0, defaultChecked: true, legit: true, note: 'Легитимно: позволява директно заснемане на нов кадър.' },
        { id: 'contacts', name: 'Достъп до телефонни контакти', risk: 30, defaultChecked: true, legit: false, note: 'Подозрително! Редакторът иска контакти уж за „лесно споделяне“, но може да изтегли адресите ви.' },
        { id: 'phone', name: 'Телефонни обаждания и състояние на телефона', risk: 25, defaultChecked: true, legit: false, note: 'Неоправдано! Фоторедакторът няма нужда да следи обажданията и мобилната мрежа на телефона.' }
      ]
    },
    {
      id: 'calc',
      name: 'Simple Calc Pro (Офлайн калкулатор)',
      category: 'Производителност',
      initialScore: 65,
      initialLevel: 'danger',
      description: 'Математически калкулатор за пресмятане на проценти, дроби и функции.',
      permissions: [
        { id: 'loc', name: 'Точно GPS местоположение', risk: 20, defaultChecked: true, legit: false, note: 'Подозрително: математическите сметки не зависят от това къде се намирате.' },
        { id: 'overlay', name: 'Показване върху други приложения (Overlay)', risk: 35, defaultChecked: true, legit: false, note: 'Сериозен риск! Може да създаде фалшив екран над банково приложение („Tapjacking“).' },
        { id: 'storage', name: 'Пълен достъп до вътрешната памет', risk: 20, defaultChecked: true, legit: false, note: 'Неоправдано за базови изчисления.' }
      ]
    },
    {
      id: 'maps',
      name: 'City Bike Navigator (Градски карти)',
      category: 'Пътуване и навигация',
      initialScore: 35,
      initialLevel: 'warning',
      description: 'Навигатор за велосипедни алеи и пешеходни маршрути.',
      permissions: [
        { id: 'loc_use', name: 'GPS локация при използване на приложението', risk: 0, defaultChecked: true, legit: true, note: 'Легитимно и задължително за изчертаване на маршрута.' },
        { id: 'loc_bg', name: 'Постоянно фоново местоположение (24/7)', risk: 25, defaultChecked: true, legit: false, note: 'Внимание: силно изтощава батерията и следи локацията ви дори когато карането е приключило.' },
        { id: 'offline_map', name: 'Съхранение на офлайн карти', risk: 0, defaultChecked: true, legit: true, note: 'Легитимно: позволява сваляне на картата на града за пестене на мобилни данни.' },
        { id: 'contacts', name: 'Свързване с приятели (Контакти)', risk: 20, defaultChecked: false, legit: false, note: 'По избор: ако искате да карате заедно, но крие риск за поверителността.' }
      ]
    }
  ];

  return `
    <div id="${esc(id)}" class="mobile-perms-auditor-wrapper sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ''}

      <div class="mpa-apps">
        ${apps.map((app, idx) => `
          <button type="button" class="sbx-btn sbx-switch perm-app-btn${idx === 0 ? ' active' : ''}" data-app="${app.id}">${esc(app.name)}</button>
        `).join('')}
      </div>

      <div class="sbx-panel">
        ${apps.map((app, idx) => `
          <div class="perm-app-card" data-app-card="${app.id}"${idx === 0 ? '' : ' hidden'}>
            <div class="sbx-titlebar">
              <span class="sbx-dots"><i></i><i></i><i></i></span>
              <span class="sbx-wintitle">${esc(app.name)}</span>
              <span class="mpa-risk">
                <span class="mpa-score">Ниво на заплаха (Risk Score): <strong class="risk-score-value sbx-mono">0</strong></span>
              </span>
            </div>
            <div class="sbx-panel-body">
              <p class="mpa-desc">${esc(app.description)} <span>Категория: ${esc(app.category)}</span></p>
              <div class="mpa-head">Искани системни разрешения (Включете/Изключете за тестване на сигурността):</div>
              <div class="mpa-list">
                ${app.permissions.map(p => `
                  <label class="sbx-note mpa-row">
                    <span>
                      <span class="mpa-name">${esc(p.name)}<span class="mpa-badge" data-level="${p.legit ? 'ok' : 'crit'}">${p.legit ? 'Легитимно' : 'Опасно'}</span></span>
                      <span class="mpa-note">${esc(p.note)}</span>
                    </span>
                    <input type="checkbox" class="perm-checkbox" data-risk="${p.risk}" data-legit="${p.legit}" data-permission-name="${esc(p.name)}" ${p.defaultChecked ? 'checked' : ''}>
                  </label>
                `).join('')}
              </div>
              <div class="sbx-feedback auditor-advice-box" role="status"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'comp-perms-auditor')!;
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  // Tab switching
  const appBtns = root.querySelectorAll<HTMLElement>('.perm-app-btn');
  const appCards = root.querySelectorAll<HTMLElement>('.perm-app-card');

  function calculateScoreForCard(card: any) {
    const checkboxes = card.querySelectorAll('.perm-checkbox');
    let totalScore = 0;
    const activeUnjustifiedPermissions: any[] = [];

    checkboxes.forEach((cb: any) => {
      if (cb.checked) {
        const r = parseInt(cb.getAttribute('data-risk'), 10) || 0;
        totalScore += r;
        const legit = cb.getAttribute('data-legit') === 'true';
        if (!legit) activeUnjustifiedPermissions.push(cb.getAttribute('data-permission-name') || 'неоправдано разрешение');
      }
    });

    const scoreVal = card.querySelector('.risk-score-value');
    const adviceBox = card.querySelector('.auditor-advice-box');

    const riskScore = Math.min(100, totalScore);
    const count = activeUnjustifiedPermissions.length;
    if (scoreVal) scoreVal.textContent = `${riskScore}/100`;

    const level = count === 0 ? 'ok' : riskScore <= 45 ? 'high' : 'crit';
    card.querySelector('.mpa-score')?.setAttribute('data-level', level);
    if (!adviceBox) return;

    const permissionList = activeUnjustifiedPermissions.join(', ');
    const active = count === 1 ? 'Активно е едно неоправдано разрешение' : `Активни са ${count} неоправдани разрешения`;
    const them = count === 1 ? 'го' : 'ги';
    const text = level === 'ok'
      ? '<strong>Отличен одит:</strong> Приложението има само необходимите му функционални права. Личните ви данни и сензори са защитени!'
      : level === 'high'
        ? `${active}: ${esc(permissionList)}. Препоръчва се да ${them} деактивирате от системните настройки.`
        : `<strong>Критична заплаха:</strong> ${active}: ${esc(permissionList)}. Отнемете ${them} от системните настройки, а ако приложението не работи безопасно без тях, го деинсталирайте.`;
    const icon = level === 'ok' ? 'fa-check' : level === 'high' ? 'fa-circle-exclamation' : 'fa-triangle-exclamation';
    adviceBox.setAttribute('data-level', level);
    adviceBox.innerHTML = `<i class="fas ${icon}"></i><span>${text}</span>`;
  }

  // Keep a single score source of truth across all permission toggles including dynamic cards
  let selectedCard = appCards[0] || null;
  root.addEventListener('change', (event) => {
    const checkbox = (event.target as Element).closest<HTMLElement>('.perm-checkbox');
    if (!checkbox) return;
    const card = checkbox.closest<HTMLElement>('.perm-app-card');
    if (card && card === selectedCard) calculateScoreForCard(card);
  });

  if (selectedCard) calculateScoreForCard(selectedCard);

  appBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const appId = btn.getAttribute('data-app');
      appBtns.forEach(b => b.classList.toggle('active', b === btn));
      appCards.forEach(card => { card.hidden = card.getAttribute('data-app-card') !== appId; });
      const nextCard = root.querySelector<HTMLElement>(`.perm-app-card[data-app-card="${appId}"]`);
      if (nextCard) {
        selectedCard = nextCard;
        calculateScoreForCard(selectedCard);
      }
    });
  });
}
