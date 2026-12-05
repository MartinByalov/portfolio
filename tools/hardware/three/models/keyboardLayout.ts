// The 104 keys of a full-size keyboard, with the Latin and the Bulgarian (BDS) letters printed on them

export type KeyTone = 'alpha' | 'mod' | 'accent';

export interface Key {
  /** Left edge and middle row line, in key units */
  x: number;
  y: number;
  w: number;
  h: number;
  row: number;
  tone: KeyTone;
  /** Printed legend. Two lines are the symbol with Shift above the plain one. */
  top: string;
  bottom: string;
  cyrillic: string;
  kind: 'letter' | 'symbol' | 'word' | 'arrow' | 'blank';
  /** The `code` of this key in the events of a real keyboard */
  code: string;
}

export const BOARD_UNITS_X = 22.5;
export const BOARD_UNITS_Y = 6.25;

const NAV_X = 15.25;
const PAD_X = 18.5;
const ROW_Y = [0, 1.25, 2.25, 3.25, 4.25, 5.25];

interface Spec {
  w?: number;
  h?: number;
  tone?: KeyTone;
  top?: string;
  bottom?: string;
  cyrillic?: string;
  kind?: Key['kind'];
}

const word = (top: string, w = 1, bottom = ''): Spec => ({ w, top, bottom, kind: 'word', tone: 'mod' });
const pair = (top: string, bottom: string, cyrillic = ''): Spec => ({ top, bottom, cyrillic, kind: 'symbol' });
const letters = (latin: string, cyrillic: string): Spec[] => {
  const marks = [...cyrillic];
  return [...latin].map((top, i) => ({ top, cyrillic: marks[i] ?? '', kind: 'letter' as const }));
};
const arrow = (top: string): Spec => ({ top, kind: 'arrow', tone: 'mod' });
const gap = (w: number) => ({ gap: w });

type Item = Spec | { gap: number };

const MAIN: Item[][] = [
  [
    { top: 'Esc', kind: 'word', tone: 'accent' }, gap(1),
    word('F1'), word('F2'), word('F3'), word('F4'), gap(0.5),
    word('F5'), word('F6'), word('F7'), word('F8'), gap(0.5),
    word('F9'), word('F10'), word('F11'), word('F12'),
  ],
  [
    pair('~', '`'), pair('!', '1'), pair('@', '2'), pair('#', '3'), pair('$', '4'), pair('%', '5'), pair('^', '6'),
    pair('&', '7'), pair('*', '8'), pair('(', '9'), pair(')', '0'), pair('_', '-'), pair('+', '='), word('← Backspace', 2),
  ],
  [word('Tab', 1.5), ...letters('QWERTYUIOP', ',УЕИШЩКСДЗ'), pair('{', '[', 'Ц'), pair('}', ']', ';'), { ...pair('|', '\\'), w: 1.5 }],
  [word('Caps Lock', 1.75), ...letters('ASDFGHJKL', 'ЬЯАОЖГТНВ'), pair(':', ';', 'М'), pair('"', "'", 'Ч'), { ...word('Enter', 2.25), tone: 'accent' }],
  [word('Shift', 2.25), ...letters('ZXCVBNM', 'ЮЙЪЭФХП'), pair('<', ',', 'Р'), pair('>', '.', 'Л'), pair('?', '/', 'Б'), word('Shift', 2.75)],
  [word('Ctrl', 1.25), word('⊞', 1.25), word('Alt', 1.25), { w: 6.25, kind: 'blank' }, word('Alt Gr', 1.25), word('⊞', 1.25), word('≡', 1.25), word('Ctrl', 1.25)],
];

const NAVIGATION: Item[][] = [
  [word('Prt Sc'), word('Scr Lk'), word('Pause')],
  [word('Insert'), word('Home'), word('Pg Up')],
  [word('Delete'), word('End'), word('Pg Dn')],
  [],
  [gap(1), arrow('↑')],
  [arrow('←'), arrow('↓'), arrow('→')],
];

const NUMPAD: Item[][] = [
  [],
  [word('Num'), word('/'), word('*'), word('-')],
  [word('7', 1, 'Home'), word('8', 1, '↑'), word('9', 1, 'Pg Up'), { ...word('+'), h: 2 }],
  [word('4', 1, '←'), word('5'), word('6', 1, '→')],
  [word('1', 1, 'End'), word('2', 1, '↓'), word('3', 1, 'Pg Dn'), { ...word('Enter'), h: 2 }],
  [word('0', 2, 'Ins'), word('.', 1, 'Del')],
];

// The codes of the keys in the order in which they are placed below
const numbered = (prefix: string, numbers: string) => [...numbers].map(n => prefix + n);
const lettered = (letters: string) => numbered('Key', letters);
const CODES: string[] = [
  'Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12',
  'Backquote', ...numbered('Digit', '1234567890'), 'Minus', 'Equal', 'Backspace',
  'Tab', ...lettered('QWERTYUIOP'), 'BracketLeft', 'BracketRight', 'Backslash',
  'CapsLock', ...lettered('ASDFGHJKL'), 'Semicolon', 'Quote', 'Enter',
  'ShiftLeft', ...lettered('ZXCVBNM'), 'Comma', 'Period', 'Slash', 'ShiftRight',
  'ControlLeft', 'MetaLeft', 'AltLeft', 'Space', 'AltRight', 'MetaRight', 'ContextMenu', 'ControlRight',
  'PrintScreen', 'ScrollLock', 'Pause', 'Insert', 'Home', 'PageUp', 'Delete', 'End', 'PageDown',
  'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight',
  'NumLock', 'NumpadDivide', 'NumpadMultiply', 'NumpadSubtract', 'Numpad7', 'Numpad8', 'Numpad9', 'NumpadAdd',
  'Numpad4', 'Numpad5', 'Numpad6', 'Numpad1', 'Numpad2', 'Numpad3', 'NumpadEnter', 'Numpad0', 'NumpadDecimal',
];

export function buildKeyLayout(): Key[] {
  const keys: Key[] = [];
  const place = (rows: Item[][], start: number) => {
    rows.forEach((items, row) => {
      let x = start;
      for (const item of items) {
        if ('gap' in item) {
          x += item.gap;
          continue;
        }
        const w = item.w ?? 1;
        const h = item.h ?? 1;
        keys.push({
          x, w, h, row,
          y: (ROW_Y[row] ?? 0) + h / 2,
          tone: item.tone ?? 'alpha',
          top: item.top ?? '',
          bottom: item.bottom ?? '',
          cyrillic: item.cyrillic ?? '',
          kind: item.kind ?? 'letter',
          code: CODES[keys.length] ?? '',
        });
        x += w;
      }
    });
  };
  place(MAIN, 0);
  place(NAVIGATION, NAV_X);
  place(NUMPAD, PAD_X);
  return keys;
}
