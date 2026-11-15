// Shared state for lesson 3.1: the computer on which the learner installs VideoLite (section 3),
// watches the processes (section 4) and removes the program (section 5). Not a component; the
// three components import it so that the result of one step becomes the start of the next.
// If the learner has not installed anything yet, the components use TYPICAL (everything accepted).

export const PARTS = {
  program:  { label: 'VideoLite - програмата', kind: 'program' },
  shortcut: { label: 'Пряк път на работния плот', kind: 'optional' },
  helper:   { label: 'VideoLite Helper - стартира се с Windows', kind: 'optional' },
  updater:  { label: 'Задача „VideoLite Update“ в Task Scheduler', kind: 'useful' },
  toolbar:  { label: 'SearchBar - лента за браузъра', kind: 'unrelated' },
  homepage: { label: 'Начална страница на браузъра: SearchPlus', kind: 'unrelated' }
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
