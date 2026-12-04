// Lesson methodics (методически разработки) modal with links to the shared Drive files

import { openListModal } from './lesson-plans.js';

// Drive file IDs: an item without an ID is listed without a link
const METHODICS = [
  { grade: '8 клас', sections: [
    { title: 'Раздел 1: Компютърни мрежи и услуги', items: [
      { title: 'Инструктаж за безопасна работа. Преговор. Входно ниво', id: '1vKKql1VmiHfra_8O2ppBP2hE-d8AF7Pe' },
      { title: '1.1. Информационни технологии за социално общуване', id: '1kz3OGPTGKIQMl1ZpgoLWcnj0rDIpWsDM' },
      { title: '1.2. Среди и средства за споделена съвместна работа', id: '1vR1TB5VlSAFv0vxPawyG18x2P9iXNpQj' },
      { title: '1.3. ИТ за социално общуване и споделена работа (упражнение)', id: '1LNjrpYXuY5a76q6lwoFJcJMCRDtSTJRy' },
      { title: '1.4. Ефективно търсене на информация', id: '1LJZw9aWx01KoavP5DLElDxi_4hjhENCX' },
      { title: '1.5. Компютърни мрежи и услуги (упражнение)', id: '1aFAvhVfITb5QTO1rKd4OgtApOlWLvSCC' }
    ] },
    { title: 'Раздел 2: Компютърни системи', items: [
      { title: '2.1. История на компютърната техника', id: '1T8rkibtD7o0VCVXu4HChfAFXS3uo_geH' },
      { title: '2.2. Съвременните компютърни системи', id: '1mMia_Yd3vMg1bmZ84elhqD_S44p8fH-F' },
      { title: '2.3. Съвременни операционни системи', id: '1YDUxzUKNoFfrRhFWrmB97itqho08pb8D' },
      { title: '2.4. Принципи на действие на съвременните мобилни устройства', id: '101FGLfG1E_6p4uVdpnS6GUd2Wf1HaxQM' },
      { title: '2.5. Съвременни мобилни устройства (упражнение)', id: '1VCMn7EQ8CXFmErLuOMjHPAFc1g6SYJ12' },
      { title: '2.6. Правила за използване и инсталиране на периферни устройства', id: '1JYpWxWBbTasT5QRxcuUfebUyfdLuYjt8' },
      { title: '2.7. Компютърни системи (обобщение)', id: '14gpyKVFHYZt10GnLS5Z4_cjBkYZ_BgPo' }
    ] },
    { title: 'Раздел 3: Приложни програми', items: [
      { title: '3.1. Инсталиране и деинсталиране на програми', id: '1nskDXoUdTgViPvo4o-sOUQpj1_PXiiEp' },
      { title: '3.2. Използване на помощни системи и самоучители', id: '1bLdNpV0RPTP8utKWFC1O5jCN8qKWrMlq' },
      { title: '3.3. Архивиране на данни', id: '17dWhmMJW6nLwoF1387Goy3gcQeCoBEXo' },
      { title: '3.4. Работа с архивирани данни (упражнение)', id: '1uv2yQ5-DW7OcN6sPWpWpDb9BG0eScVRL' }
    ] }
  ] },
  { grade: '10 клас', sections: [
    { title: 'Раздел 1: Начален преговор и входно ниво', items: [
      { title: '1. Инструктаж за безопасна работа. Преговор. Входно ниво', id: '1RP2aoM2zdKrIwQI7QDdajP8zhLm-lsoN' }
    ] }
  ] }
];

function renderItem(item: any) {
  const label = `<i class="fas fa-file-word" aria-hidden="true"></i>
        <span>${item.title}</span>`;
  if (!item.id) return `<li><div class="plans-item">${label}</div></li>`;
  return `<li>
      <a href="https://drive.google.com/file/d/${item.id}/view" target="_blank" rel="noopener noreferrer">
        ${label}
        <i class="fas fa-up-right-from-square" aria-hidden="true"></i>
      </a>
    </li>`;
}

function renderSection(section: any) {
  return `<div class="plans-section">${section.title}</div>
    <ul class="plans-list">${section.items.map(renderItem).join('')}</ul>`;
}

function renderGroup(group: any) {
  return `<h4 class="plans-grade">${group.grade}</h4>${group.sections.map(renderSection).join('')}`;
}

export function open() {
  openListModal({
    title: 'Методически разработки',
    icon: 'fa-file-lines',
    body: METHODICS.map(renderGroup).join('')
  });
}
