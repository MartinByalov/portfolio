// Shared PC state for lesson 3.1 linking installer choices (section 3), Task Manager (section 4), and cleanup (section 5)

export const PARTS = {
  program:  { label: 'VideoLite - основна програма (C:\\Program Files\\VideoLite)', kind: 'program' },
  shortcut: { label: 'Пряк път на работния плот (Desktop shortcut)', kind: 'optional' },
  helper:   { label: 'VideoLite Helper - фонов процес при стартиране на Windows', kind: 'optional' },
  updater:  { label: 'Задача „VideoLite Update“ в Task Scheduler', kind: 'useful' },
  toolbar:  { label: 'SearchBar - допълнителна рекламна лента за браузъра', kind: 'unrelated' },
  homepage: { label: 'Променена начална страница на браузъра: SearchPlus', kind: 'unrelated' }
};

export const TYPICAL = {
  source: 'default',
  mode: 'typical',
  parts: { program: true, shortcut: true, helper: true, updater: true, toolbar: true, homepage: true }
};

let pc = null;

export function getPc() { return pc || TYPICAL; }
export function hasLearnerPc() { return !!pc; }

export function setPc(next) {
  pc = next;
  window.dispatchEvent(new CustomEvent('l31-pc', { detail: pc }));
}

export function onPc(cb) {
  window.addEventListener('l31-pc', e => cb(e.detail));
}
