// Textbooks, books and manuals (учебници, книги, ръководства) modal with links to shared Drive files

import { openListModal } from './lesson-plans.js';

// Drive folder: 1OE_xlMZW_N0LXk_Du9i3_Xu33BjU8zD1 (Ръководства public: 1kf7QuCiRUCckc79iHvk3TsbWGaCQ8hJV)
const TEXTBOOKS_AND_MANUALS = [
  { group: 'Учебници', sections: [
    { title: 'Икономика', items: [
      { title: 'Богатството на народите. Изследване на неговата природа и причини - Адам Смит', id: '' },
      { title: 'Макроикономическа теория и политика - учебник', id: '' },
      { title: 'Най-богатият човек във Вавилон - Джордж Клейсън', id: '' },
      { title: 'Принципи - Рей Далио', id: '' },
      { title: 'Учебник Икономическа Информатика', id: '' },
      { title: 'Черният лебед - Насим Талеб', id: '' }
    ] },
    { title: 'Математика', items: [
      { title: 'Аналитична геометрия - Румен Даскалов', id: '' },
      { title: 'За правилните многостени - Пенка Рангелова', id: '' },
      { title: 'Измерване и оценяване в образованието - Кирил Банков', id: '' },
      { title: 'ИКТ в обучението по математика', id: '' },
      { title: 'Интегриране на ИКТ в обучението по математика в началното училище (Автореферат) - Иван Душков', id: '' },
      { title: 'Математика 6 клас', id: '' },
      { title: 'Математика 7 клас', id: '' },
      { title: 'Математика 8 клас - Архимед', id: '' },
      { title: 'Математика 9 клас - Архимед', id: '' },
      { title: 'Математика 10 клас - Архимед', id: '' },
      { title: 'Математика 11 клас - Архимед', id: '' },
      { title: 'Математика 12 клас - Архимед', id: '' },
      { title: 'Многостенен ъгъл. Правилни многостени', id: '' },
      { title: 'Непрекъснати функции в краен и затворен интервал - Галина Люцканова', id: '' },
      { title: 'Съвременни подходи за повишаване ефективността на образователния процес (Автореферат) - Мария Гайдарова', id: '' }
    ] },
    { title: 'Програмиране', items: [
      { title: 'HTML5 and CSS3 - Andy Harris', id: '' },
      { title: 'Java - Barry Burd', id: '' },
      { title: 'Open Data Structures in Java - Pat Morin', id: '' },
      { title: 'Programming basics with Java - Svetlin Nakov', id: '' },
      { title: 'Thinking in Java 3rd edition - Bruce Eckel', id: '' },
      { title: 'Thinking in Java 4th edition - Bruce Eckel', id: '' },
      { title: 'Въведение в програмирането с Java - Светлин Наков', id: '' },
      { title: 'Интегрирани информационни системи в индустрията', id: '' }
    ] },
    { title: 'Философия', items: [
      { title: 'Кратка история на времето - Стивън Хокинг', id: '' },
      { title: 'Мисленето - Даниел Канеман', id: '' }
    ] }
  ] },
  { group: 'Книги', items: [
    { title: 'Тангра Част 1 Ксеркс - Токораз Исто', id: '' }
  ] },
  { group: 'Ръководства', items: [
    { title: 'ESTEEM Ръководство (BG)', id: '1gsfNSMExj55vuExEtCxCfz2Xn5GIX8JP' },
    { title: 'Проект разнообразие - Наръчник за учители', folderId: '1kf7QuCiRUCckc79iHvk3TsbWGaCQ8hJV' },
    { title: 'Пътеводител - Училища за пример', folderId: '1kf7QuCiRUCckc79iHvk3TsbWGaCQ8hJV' }
  ] },
  { group: 'Други', items: [
    { title: '„Технически анализ на финансовите пазари“ – Джон Мърфи', id: '' },
    { title: '„Най-богатият човек във Вавилон“ – Джордж С. Клейсън', id: '' },
    { title: '„Богат татко, беден татко“ – Робърт Кийосаки', id: '' },
    { title: '„Трейдинг в зоната“ – Марк Дъглас', id: '' },
    { title: '„Психология на инвестирането“ – Джон Нофсингър', id: '' },
    { title: '„Психология на парите“ – Морган Хаузел', id: '' },
    { title: '„Ефектът на натрупването“ – Дарън Харди', id: '' },
    { title: '„Атомни навици“ – Джеймс Клиър', id: '' },
    { title: '„Принципът 80/20“ – Ричард Кох', id: '' },
    { title: '„Черният лебед“ – Насим Талеб', id: '' },
    { title: '„Да заблудиш случайността“ – Насим Талеб', id: '' },
    { title: '„Как да печелим приятели и да влияем на другите“ – Дейл Карнеги', id: '' },
    { title: '„Grit: Силата на страстта и упоритостта“ – Анджела Дъкуърт', id: '' },
    { title: '„Мисленето (Mindset)“ – Карол Дуек', id: '' },
    { title: '„Изключителните“ (Outliers) – Малкълм Гладуел', id: '' }
  ] }
];

function renderItem(item: any) {
  const url = item.id
    ? `https://drive.google.com/file/d/${item.id}/view`
    : item.folderId
      ? `https://drive.google.com/drive/folders/${item.folderId}`
      : '';
  const icon = url ? 'fa-file-pdf' : 'fa-book';
  const label = `<i class="fas ${icon}" aria-hidden="true"></i>
        <span>${item.title}</span>`;
  if (!url) return `<li><div class="plans-item">${label}</div></li>`;
  return `<li>
      <a href="${url}" target="_blank" rel="noopener noreferrer">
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
  const content = group.sections
    ? group.sections.map(renderSection).join('')
    : `<ul class="plans-list">${group.items.map(renderItem).join('')}</ul>`;
  return `<h4 class="plans-grade">${group.group}</h4>${content}`;
}

export function open() {
  openListModal({
    title: 'Учебници, Книги, Ръководства',
    icon: 'fa-book-open',
    body: TEXTBOOKS_AND_MANUALS.map(renderGroup).join('')
  });
}
