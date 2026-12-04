// Forms, schedules and templates (бланки, графици, формуляри) modal with links to shared Drive files

import { openListModal } from './lesson-plans.js';

// Drive folder: 111tRKdQ5cNnPP6obPk6nC8nKgi62f6UU (Бланки, Графици, Формуляри, Шаблони)
const TEACHER_DOCUMENTS = [
  { group: 'Бланки', items: [
    { title: 'Очакват се файлове', id: '' }
  ] },
  { group: 'Графици', items: [
    { title: 'Очакват се файлове', id: '' }
  ] },
  { group: 'Формуляри', items: [
    { title: 'Очакват се файлове', id: '' }
  ] },
  { group: 'Шаблони', items: [
    { title: 'Очакват се файлове', id: '' }
  ] }
];

function renderItem(item: any) {
  const icon = item.id ? 'fa-file-pdf' : 'fa-file-lines';
  const label = `<i class="fas ${icon}" aria-hidden="true"></i>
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
  return `<h4 class="plans-grade">${group.group}</h4><ul class="plans-list">${group.items.map(renderItem).join('')}</ul>`;
}

export function open() {
  openListModal({
    title: 'Бланки, Графици, Формуляри',
    icon: 'fa-folder-open',
    body: TEACHER_DOCUMENTS.map(renderGroup).join('')
  });
}
