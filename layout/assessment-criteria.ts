// Assessment criteria (критерии за оценяване) modal with links to the shared Drive files

import { openListModal } from './lesson-plans.js';

// Drive file IDs: replacing a file by delete + upload changes its ID, so update it here
const ASSESSMENT_CRITERIA = [
  { group: 'Критерии за оценяване', items: [
    { title: 'Информационни технологии (ИТ)', id: '1xUdeORWvjgO7yJZ6CZSZJBkHkVdKaq_O' },
    { title: 'Информационни технологии (вариант)', id: '1MOaMnEFnAKiW5ifX_rr-OXMLnqTgU7uL' },
    { title: 'Въведение в професията (РПП, ДП)', id: '19zpAWf5FMEon708lFQRid-UEHme61PbB' },
    { title: 'Икономическо информационно осигуряване (ИИО)', id: '1u0AExUl29WuZ5uyAPJUqlsMwebpm0Kh7' },
    { title: 'УП ИКТ в съдебната власт', id: '1BA4Ox2pe0TFW8Z5fIkHqIlyhsYMtmUZz' }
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

function renderGroup(group: any) {
  return `<ul class="plans-list">${group.items.map(renderItem).join('')}</ul>`;
}

export function open() {
  openListModal({
    title: 'Критерии за оценяване',
    icon: 'fa-clipboard-check',
    body: ASSESSMENT_CRITERIA.map(renderGroup).join('')
  });
}
