// A small spreadsheet that behaves like Excel: formulas, coloured reference frames, copying that moves the
// addresses, F4, sorting with the Sort dialog and its warning, AutoFilter, Custom AutoFilter, Advanced Filter,
// Data Validation with Input Message / Error Alert / Circle Invalid Data, undo, and goals that tick themselves

import { formatInline } from '../utils/course-text.js';
import {
  matchColumnFilter,
  matchAdvancedCriteriaRow,
  parseListSource,
  validateCellValue,
  type ColumnFilter,
  type FilterOp,
  type ValidationAllow,
  type ValidationDataOp,
  type ValidationErrorStyle,
  type ValidationRule,
} from '../utils/sheet-filter-validation.js';

type Err = { err: string };
type Value = number | string | Err | null;
type Ref = { col: number; row: number; absCol: boolean; absRow: boolean };
type Area = { c1: number; r1: number; c2: number; r2: number };
type Level = { col: number; order: 'asc' | 'desc' | 'custom'; list: number };

const ERRORS: Record<string, string> = {
  '#DIV/0!': 'Деление на нула. Делителят е нула или празна клетка.',
  '#VALUE!': 'Формулата използва текст там, където се очаква число.',
  '#REF!': 'Формулата препраща към несъществуваща клетка. Получава се, когато при копиране адресът излезе извън таблицата.',
  '#NAME?': 'Непознато име или грешка в записа. Проверете как е написана формулата.',
  '#CYCLE!': 'Кръгова препратка - формулата използва собствената си клетка.',
};
const FRAME_COLORS = ['#2563eb', '#dc2626', '#7c3aed', '#16a34a', '#ea580c', '#0891b2'];
const FUNCTIONS = ['SUM', 'AVERAGE', 'MIN', 'MAX', 'COUNT'];

const FILTER_OPS: Array<[FilterOp, string]> = [
  ['', '- изберете условие -'],
  ['eq', 'equals (равно на)'],
  ['neq', 'does not equal (различно от)'],
  ['gt', 'is greater than (по-голямо от)'],
  ['gte', 'is greater than or equal to (по-голямо или равно на)'],
  ['lt', 'is less than (по-малко от)'],
  ['lte', 'is less than or equal to (по-малко или равно на)'],
  ['begins', 'begins with (започва със)'],
  ['not_begins', 'does not begin with (не започва със)'],
  ['ends', 'ends with (завършва на)'],
  ['not_ends', 'does not end with (не завършва на)'],
  ['contains', 'contains (съдържа)'],
  ['not_contains', 'does not contain (не съдържа)'],
];

const VALIDATION_ALLOW_OPTS: Array<[ValidationAllow, string]> = [
  ['any', 'Any value (Всяка стойност)'],
  ['whole', 'Whole number (Цяло число)'],
  ['decimal', 'Decimal (Десетично число)'],
  ['list', 'List (Списък)'],
  ['textLength', 'Text length (Дължина на текста)'],
];

const VALIDATION_DATA_OPS: Array<[ValidationDataOp, string]> = [
  ['between', 'between (между)'],
  ['notBetween', 'not between (извън интервала)'],
  ['equal', 'equal to (равно на)'],
  ['notEqual', 'not equal to (различно от)'],
  ['greaterThan', 'greater than (по-голямо от)'],
  ['lessThan', 'less than (по-малко от)'],
  ['greaterOrEqual', 'greater than or equal to (по-голямо или равно на)'],
  ['lessOrEqual', 'less than or equal to (по-малко или равно на)'],
];

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const isErr = (v: Value): v is Err => typeof v === 'object' && v !== null;
const colName = (c: number) => (c >= 26 ? String.fromCharCode(64 + Math.floor(c / 26)) : '') + String.fromCharCode(65 + (c % 26));
const colIndex = (name: string) => name.length === 1 ? name.charCodeAt(0) - 65 : (name.charCodeAt(0) - 64) * 26 + name.charCodeAt(1) - 65;
const addr = (c: number, r: number) => colName(c) + (r + 1);

function parseAddr(text: string): { col: number; row: number } | null {
  const m = /^\$?([A-Z]{1,2})\$?(\d+)$/.exec(text.trim().toUpperCase());
  return m ? { col: colIndex(m[1]), row: Number(m[2]) - 1 } : null;
}

function parseArea(text: string): Area | null {
  const [a, b] = text.split(':');
  const p = parseAddr(a);
  const q = b ? parseAddr(b) : p;
  if (!p || !q) return null;
  return { c1: Math.min(p.col, q.col), r1: Math.min(p.row, q.row), c2: Math.max(p.col, q.col), r2: Math.max(p.row, q.row) };
}

function eachCell(area: Area, fn: (c: number, r: number) => void) {
  for (let r = area.r1; r <= area.r2; r++) for (let c = area.c1; c <= area.c2; c++) fn(c, r);
}

// Numbers the way the Bulgarian Excel shows them: decimal comma, at most a few decimals
function showNumber(n: number, places?: number) {
  if (!isFinite(n)) return '#NUM!';
  const text = places == null ? String(Math.round(n * 10000) / 10000) : n.toFixed(places);
  return text.replace('.', ',');
}

// ----- formulas -----

type Token = { t: 'num' | 'ref' | 'fn' | 'op' | 'sep'; v: string; start: number; end: number };

const TOKEN_RE = /\s*(?:(\d+(?:\.\d+)?)|(\$?[A-Z]{1,2}\$?\d+)|([A-Z]+)\s*\(|([+\-*/^():])|([,;]))/gy;

function tokenize(src: string): Token[] | null {
  const text = src.toUpperCase();
  const out: Token[] = [];
  let pos = 0;
  while (pos < text.length) {
    if (!text.slice(pos).trim()) break;
    TOKEN_RE.lastIndex = pos;
    const m = TOKEN_RE.exec(text);
    if (!m) return null;
    const start = m.index + m[0].length - m[0].trimStart().length;
    const end = TOKEN_RE.lastIndex;
    const t: Token['t'] = m[1] ? 'num' : m[2] ? 'ref' : m[3] ? 'fn' : m[4] ? 'op' : 'sep';
    out.push({ t, v: m[1] || m[2] || m[3] || m[4] || m[5], start, end });
    pos = end;
  }
  return out;
}

function readRef(text: string): Ref {
  const m = /^(\$?)([A-Z]{1,2})(\$?)(\d+)$/.exec(text)!;
  return { absCol: !!m[1], col: colIndex(m[2]), absRow: !!m[3], row: Number(m[4]) - 1 };
}

const writeRef = (r: Ref) => (r.absCol ? '$' : '') + colName(r.col) + (r.absRow ? '$' : '') + (r.row + 1);

// The references of a formula with their place in the text, for the coloured frames
function formulaRefs(formula: string): Array<{ text: string; start: number; end: number; area: Area }> {
  const tokens = tokenize(formula.slice(1));
  if (!tokens) return [];
  const out: Array<{ text: string; start: number; end: number; area: Area }> = [];
  for (let i = 0; i < tokens.length; i++) {
    const tk = tokens[i];
    if (tk.t !== 'ref') continue;
    const a = readRef(tk.v);
    let end = tk.end, text = tk.v, b = a;
    if (tokens[i + 1]?.v === ':' && tokens[i + 2]?.t === 'ref') {
      b = readRef(tokens[i + 2].v);
      end = tokens[i + 2].end;
      text = tk.v + ':' + tokens[i + 2].v;
      i += 2;
    }
    out.push({ text, start: tk.start + 1, end: end + 1, area: { c1: Math.min(a.col, b.col), r1: Math.min(a.row, b.row), c2: Math.max(a.col, b.col), r2: Math.max(a.row, b.row) } });
  }
  return out;
}

// A copied formula: every address that is not locked with $ moves by the same distance as the formula
function shiftFormula(formula: string, dRow: number, dCol: number, maxCol: number, maxRow: number) {
  return '=' + formula.slice(1).replace(/(\$?)([A-Z]{1,2})(\$?)(\d+)(?![A-Z(])/gi, (whole) => {
    const ref = readRef(whole.toUpperCase());
    if (!ref.absCol) ref.col += dCol;
    if (!ref.absRow) ref.row += dRow;
    if (ref.col < 0 || ref.row < 0 || ref.col >= maxCol || ref.row >= maxRow) return '#REF!';
    return writeRef(ref);
  });
}

// F4 goes through A1, $A$1, A$1, $A1 for the address at the caret
function cycleRef(text: string, caret: number): { text: string; caret: number } | null {
  const re = /\$?[A-Z]{1,2}\$?\d+/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const start = m.index, end = start + m[0].length;
    if (caret < start || caret > end) continue;
    const r = readRef(m[0].toUpperCase());
    const next = !r.absCol && !r.absRow ? [true, true] : r.absCol && r.absRow ? [false, true] : !r.absCol && r.absRow ? [true, false] : [false, false];
    r.absCol = next[0]; r.absRow = next[1];
    const out = writeRef(r);
    return { text: text.slice(0, start) + out + text.slice(end), caret: start + out.length };
  }
  return null;
}

class Parser {
  private i = 0;
  constructor(private tokens: Token[], private get: (c: number, r: number) => Value, private size: { cols: number; rows: number }) {}

  run(): Value {
    const v = this.expr();
    if (this.i < this.tokens.length) return { err: '#NAME?' };
    return v;
  }

  private peek() { return this.tokens[this.i]; }

  private num(v: Value | Value[]): number | Err {
    if (Array.isArray(v)) return { err: '#VALUE!' };
    if (isErr(v)) return v;
    if (v === null) return 0;
    if (typeof v === 'number') return v;
    return { err: '#VALUE!' };
  }

  private bin(a: Value, b: Value, f: (x: number, y: number) => number | Err): Value {
    const x = this.num(a), y = this.num(b);
    if (isErr(x)) return x;
    if (isErr(y)) return y;
    return f(x, y);
  }

  private expr(): Value {
    let v = this.term();
    while (this.peek()?.t === 'op' && (this.peek().v === '+' || this.peek().v === '-')) {
      const op = this.tokens[this.i++].v;
      const w = this.term();
      v = this.bin(v, w, (x, y) => op === '+' ? x + y : x - y);
    }
    return v;
  }

  private term(): Value {
    let v = this.power();
    while (this.peek()?.t === 'op' && (this.peek().v === '*' || this.peek().v === '/')) {
      const op = this.tokens[this.i++].v;
      const w = this.power();
      v = this.bin(v, w, (x, y) => op === '*' ? x * y : (y === 0 ? { err: '#DIV/0!' } : x / y));
    }
    return v;
  }

  private power(): Value {
    let v = this.unary();
    while (this.peek()?.t === 'op' && this.peek().v === '^') {
      this.i++;
      const w = this.unary();
      v = this.bin(v, w, (x, y) => Math.pow(x, y));
    }
    return v;
  }

  private unary(): Value {
    const tk = this.peek();
    if (tk?.t === 'op' && (tk.v === '-' || tk.v === '+')) {
      this.i++;
      const v = this.num(this.unary());
      return isErr(v) ? v : (tk.v === '-' ? -v : v);
    }
    return this.single(this.primary());
  }

  private single(v: Value | Value[]): Value {
    return Array.isArray(v) ? { err: '#VALUE!' } : v;
  }

  private primary(): Value | Value[] {
    const tk = this.tokens[this.i++];
    if (!tk) return { err: '#NAME?' };
    if (tk.t === 'num') return Number(tk.v);
    if (tk.t === 'op' && tk.v === '(') {
      const v = this.expr();
      if (this.tokens[this.i++]?.v !== ')') return { err: '#NAME?' };
      return v;
    }
    if (tk.t === 'ref') {
      const a = readRef(tk.v);
      if (this.peek()?.v === ':' && this.tokens[this.i + 1]?.t === 'ref') {
        this.i++;
        const b = readRef(this.tokens[this.i++].v);
        const list: Value[] = [];
        eachCell({ c1: Math.min(a.col, b.col), r1: Math.min(a.row, b.row), c2: Math.max(a.col, b.col), r2: Math.max(a.row, b.row) }, (c, r) => list.push(this.get(c, r)));
        return list;
      }
      if (a.col >= this.size.cols || a.row >= this.size.rows) return { err: '#REF!' };
      return this.get(a.col, a.row);
    }
    if (tk.t === 'fn') {
      const args: Array<Value | Value[]> = [];
      if (this.peek()?.v !== ')') {
        do { args.push(this.peek()?.t === 'ref' ? this.primaryRange() : this.expr()); } while (this.peek()?.t === 'sep' && ++this.i);
      }
      if (this.tokens[this.i++]?.v !== ')') return { err: '#NAME?' };
      return this.call(tk.v, args);
    }
    return { err: '#NAME?' };
  }

  // A function argument that starts with an address may be a range or an expression such as B2*2
  private primaryRange(): Value | Value[] {
    const save = this.i;
    const v = this.primary();
    if (Array.isArray(v)) return v;
    this.i = save;
    return this.expr();
  }

  // Like Excel: inside a range text and empty cells are skipped, a number typed straight into the function counts
  private call(name: string, args: Array<Value | Value[]>): Value {
    if (!FUNCTIONS.includes(name)) return { err: '#NAME?' };
    const nums: number[] = [];
    for (const a of args) {
      const list = Array.isArray(a) ? a : [a];
      for (const v of list) {
        if (isErr(v)) return v;
        if (typeof v === 'number') nums.push(v);
      }
    }
    if (name === 'COUNT') return nums.length;
    if (name === 'SUM') return nums.reduce((s, x) => s + x, 0);
    if (!nums.length) return name === 'AVERAGE' ? { err: '#DIV/0!' } : 0;
    if (name === 'AVERAGE') return nums.reduce((s, x) => s + x, 0) / nums.length;
    return name === 'MIN' ? Math.min(...nums) : Math.max(...nums);
  }
}

// ----- the component -----

type Sheet = Record<string, string>;

function readInitial(comp: ComponentData): Sheet {
  const out: Sheet = {};
  for (const [key, value] of Object.entries(comp.cells || {})) out[key.toUpperCase()] = typeof value === 'number' ? String(value).replace('.', ',') : String(value);
  return out;
}

function areaList(list: unknown): Area[] {
  return (Array.isArray(list) ? list : list ? [list] : []).map(x => parseArea(String(x))).filter((x): x is Area => !!x);
}

const inAreas = (areas: Area[], c: number, r: number) => areas.some(a => c >= a.c1 && c <= a.c2 && r >= a.r1 && r <= a.r2);

export function render(comp: ComponentData) {
  const id = comp.id || 'sheet-lab';
  const tools: string[] = comp.tools || ['formulas'];
  const btn = (tool: string, cls: string, label: string, title: string) => tools.includes(tool)
    ? `<button type="button" class="sl2-tool ${cls}" title="${esc(title)}">${esc(label)}</button>` : '';
  return `
    <section id="${esc(id)}" class="component sl2-card">
      ${comp.lead ? `<p class="sl2-lead">${formatInline(comp.lead)}</p>` : ''}
      ${comp.goals?.length ? `<div class="sl2-goals" aria-live="polite"></div>` : ''}
      <div class="sl2-excel">
        <div class="sl2-toolbar" role="toolbar" aria-label="Инструменти на таблицата">
          <span class="sl2-title">${esc(comp.title || 'Таблица')}</span>
          ${btn('quicksort', 'sl2-az', 'A→Z', 'Сортиране във възходящ ред')}
          ${btn('quicksort', 'sl2-za', 'Z→A', 'Сортиране в низходящ ред')}
          ${btn('sort', 'sl2-sort', 'Sort…', 'Сортиране по няколко критерия')}
          ${btn('filter', 'sl2-filter-toggle', 'Filter', 'Включване или изключване на бутоните за филтриране (Data → Filter)')}
          ${btn('filter', 'sl2-filter-clear', 'Clear', 'Изчистване на активния филтър (Data → Clear)')}
          ${btn('advanced', 'sl2-advanced', 'Advanced…', 'Разширен филтър с помощна таблица (Data → Advanced)')}
          ${btn('validation', 'sl2-validation', 'Data Validation…', 'Задаване на правило за валидност на данните (Data → Data Validation)')}
          ${btn('validation', 'sl2-circle-invalid', 'Circle Invalid Data', 'Ограждане с червен овал на невалидните стойности в таблицата')}
          ${btn('formulas', 'sl2-show', 'Покажи формулите', 'Показване на формулите (Ctrl+`)')}
          <button type="button" class="sl2-tool sl2-undo" title="Отмяна (Ctrl+Z)">Отмени</button>
          <button type="button" class="sl2-tool sl2-reset" title="Връщане на таблицата в начален вид">Отначало</button>
        </div>
        <div class="sl2-bar">
          <span class="sl2-name" aria-label="Избрана клетка"></span>
          <span class="sl2-fx" aria-hidden="true">fx</span>
          <div class="sl2-input-wrap">
            <input class="sl2-input" type="text" spellcheck="false" autocomplete="off" aria-label="Съдържание на клетката">
            <div class="sl2-colored" aria-hidden="true"></div>
          </div>
        </div>
        <div class="sl2-input-tip" hidden aria-live="polite"></div>
        <div class="sl2-scroll"><table class="sl2-grid" role="grid" tabindex="0" aria-label="${esc(comp.title || 'Таблица')}"></table><input class="sl2-editor" type="text" spellcheck="false" autocomplete="off" aria-label="Писане в клетката" hidden></div>
        <div class="sl2-status" aria-live="polite"></div>
        <div class="sl2-dialog" hidden></div>
      </div>
      ${comp.hints?.length ? `<button type="button" class="cp-help-toggle sl2-hint" aria-expanded="false" aria-controls="${esc(id)}-help">💡 Покажи подсказка</button>
      <div class="cp-help-box sl2-hint-box" id="${esc(id)}-help" hidden>${(comp.hints as string[]).map((h, i) => `${i + 1}. ${formatInline(h)}`).join('\n')}</div>` : ''}
      <div class="pil-feedback sl2-done"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'sheet-lab');
  if (!root) return;
  const cols: number = comp.cols || 8;
  const rows: number = comp.rows || 12;
  const size = { cols, rows };
  const initial = readInitial(comp);
  const locked = areaList(comp.locked);
  const bold = areaList(comp.bold);
  const formats: Array<{ area: Area; places: number }> = Object.entries(comp.formats || {}).flatMap(([k, v]) => {
    const area = parseArea(k);
    return area ? [{ area, places: (String(v).split('.')[1] || '').length }] : [];
  });
  const table = comp.table ? parseArea(comp.table) : null;
  const defaultCriteriaRange: string = comp.criteriaRange || '';
  const customLists: string[][] = comp.customLists || [];
  const widths: Record<string, number> = comp.widths || {};
  const goals: Array<{ text: string; check: any }> = comp.goals || [];
  const tools: string[] = comp.tools || ['formulas'];

  const grid = root.querySelector<HTMLTableElement>('.sl2-grid')!;
  const input = root.querySelector<HTMLInputElement>('.sl2-input')!;
  const cellInput = root.querySelector<HTMLInputElement>('.sl2-editor')!;
  const scroller = root.querySelector<HTMLElement>('.sl2-scroll')!;
  const colored = root.querySelector<HTMLElement>('.sl2-colored')!;
  const nameBox = root.querySelector<HTMLElement>('.sl2-name')!;
  const inputTip = root.querySelector<HTMLElement>('.sl2-input-tip')!;
  const status = root.querySelector<HTMLElement>('.sl2-status')!;
  const goalsEl = root.querySelector<HTMLElement>('.sl2-goals');
  const doneEl = root.querySelector<HTMLElement>('.sl2-done')!;
  const dialog = root.querySelector<HTMLElement>('.sl2-dialog')!;
  const hintBox = root.querySelector<HTMLElement>('.sl2-hint-box');

  let sheet: Sheet = { ...initial };
  let history: Sheet[] = [];
  let clip: { col: number; row: number; area: Area } | null = null;
  let showFormulas = false;
  let editing = false;
  let editor = input;
  let typed = false;
  let pointRef: { start: number; end: number; from: string; to: string } | null = null;
  let filling: { from: Area; to: Area | null } | null = null;
  const start = parseAddr(comp.select || 'A1') || { col: 0, row: 0 };
  let sel = { col: start.col, row: start.row };
  let anchor = { ...sel };
  let values: Record<string, Value> = {};

  // Filter & Advanced Filter state
  let filterButtonsOn = tools.includes('filter') && comp.filterActive !== false;
  let colFilters: Record<number, ColumnFilter> = {};
  let advancedFilterRows: Set<number> | null = null;
  let lastListRangeText = comp.table || (table ? `${addr(table.c1, table.r1)}:${addr(table.c2, table.r2)}` : 'A1:E15');
  let lastCriteriaRangeText = defaultCriteriaRange;

  // Data Validation state
  const initialValidations: ValidationRule[] = Array.isArray(comp.validations)
    ? (comp.validations as ValidationRule[]).map(v => ({ ...v }))
    : [];
  let validationRules: ValidationRule[] = initialValidations.map(v => ({ ...v }));
  let showInvalidCircles = false;
  let everCircledInvalid = false;
  let openListCell: string | null = null;

  // Sticky goal tracking for multi-step workflows on the same dataset
  const stickyMet = new Set<number>();

  const raw = (c: number, r: number) => sheet[addr(c, r)] ?? '';
  const selArea = (): Area => ({ c1: Math.min(sel.col, anchor.col), r1: Math.min(sel.row, anchor.row), c2: Math.max(sel.col, anchor.col), r2: Math.max(sel.row, anchor.row) });
  const isTextNumber = (text: string) => text.startsWith("'") && /^'\s*-?\d+(?:[.,]\d+)?\s*$/.test(text);

  function validationForCell(c: number, r: number): ValidationRule | undefined {
    for (let i = validationRules.length - 1; i >= 0; i--) {
      const rule = validationRules[i];
      const area = parseArea(rule.range);
      if (area && c >= area.c1 && c <= area.c2 && r >= area.r1 && r <= area.r2) {
        return rule;
      }
    }
    return undefined;
  }

  function defaultValidationRangeForSelection(): string {
    const area = selArea();
    if (area.c1 !== area.c2 || area.r1 !== area.r2) {
      return `${addr(area.c1, area.r1)}:${addr(area.c2, area.r2)}`;
    }
    if (table && sel.col >= table.c1 && sel.col <= table.c2) {
      return `${addr(sel.col, table.r1 + 1)}:${addr(sel.col, table.r2)}`;
    }
    return addr(sel.col, sel.row);
  }

  function hasActiveFilter(): boolean {
    return Object.keys(colFilters).length > 0 || advancedFilterRows !== null;
  }

  function isRowVisible(r: number): boolean {
    if (!table || r <= table.r1 || r > table.r2) return true;
    if (advancedFilterRows !== null && !advancedFilterRows.has(r)) return false;
    for (const [colStr, flt] of Object.entries(colFilters)) {
      const c = Number(colStr);
      const v = values[addr(c, r)];
      const cellVal = v == null || isErr(v) ? raw(c, r) : v;
      if (!matchColumnFilter(cellVal, flt)) return false;
    }
    return true;
  }

  function visibleTableRowNumbers(): number[] {
    if (!table) return [];
    const out: number[] = [];
    for (let r = table.r1 + 1; r <= table.r2; r++) {
      if (isRowVisible(r)) out.push(r + 1);
    }
    return out;
  }

  function recalc() {
    values = {};
    const busy = new Set<string>();
    const get = (c: number, r: number): Value => {
      const key = addr(c, r);
      if (key in values) return values[key];
      if (busy.has(key)) return { err: '#CYCLE!' };
      const text = sheet[key] ?? '';
      let v: Value;
      if (text === '') v = null;
      else if (text.startsWith('=')) {
        busy.add(key);
        const tokens = tokenize(text.slice(1));
        v = tokens ? new Parser(tokens, get, size).run() : { err: '#NAME?' };
        if (typeof v === 'number' && !isFinite(v)) v = { err: '#DIV/0!' };
        busy.delete(key);
      } else if (text.startsWith("'")) v = text.slice(1);
      else if (/^-?\d+(?:[.,]\d+)?$/.test(text.trim())) v = Number(text.trim().replace(',', '.'));
      else v = text;
      values[key] = v;
      return v;
    };
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) get(c, r);
  }

  const valueAt = (key: string) => values[key.toUpperCase()] ?? null;

  function display(c: number, r: number): { text: string; cls: string } {
    const text = raw(c, r);
    if (showFormulas && text.startsWith('=')) return { text, cls: 'is-formula' };
    const v = values[addr(c, r)];
    if (v == null) return { text: '', cls: '' };
    if (isErr(v)) return { text: v.err, cls: 'is-error' };
    if (typeof v === 'number') {
      const fmt = formats.find(f => c >= f.area.c1 && c <= f.area.c2 && r >= f.area.r1 && r <= f.area.r2);
      return { text: showNumber(v, fmt?.places), cls: 'is-number' };
    }
    return { text: v, cls: isTextNumber(text) ? 'is-text-number' : '' };
  }

  // Coloured frames around every range the formula uses, like Excel's range finder
  function frames(): Map<string, { color: string; top: boolean; bottom: boolean; left: boolean; right: boolean }> {
    const map = new Map<string, { color: string; top: boolean; bottom: boolean; left: boolean; right: boolean }>();
    const formula = editing ? input.value : raw(sel.col, sel.row);
    if (!formula.startsWith('=')) return map;
    formulaRefs(formula).forEach((ref, i) => {
      const color = FRAME_COLORS[i % FRAME_COLORS.length];
      eachCell(ref.area, (c, r) => {
        if (c >= cols || r >= rows) return;
        map.set(addr(c, r), { color, top: r === ref.area.r1, bottom: r === ref.area.r2, left: c === ref.area.c1, right: c === ref.area.c2 });
      });
    });
    return map;
  }

  function paintColored() {
    const formula = editing ? input.value : raw(sel.col, sel.row);
    if (!formula.startsWith('=')) { colored.innerHTML = esc(formula); return; }
    let html = '', last = 0;
    formulaRefs(formula).forEach((ref, i) => {
      html += esc(formula.slice(last, ref.start)) + `<span style="color:${FRAME_COLORS[i % FRAME_COLORS.length]}">${esc(formula.slice(ref.start, ref.end))}</span>`;
      last = ref.end;
    });
    colored.innerHTML = html + esc(formula.slice(last));
  }

  function paintInputTip() {
    const rule = validationForCell(sel.col, sel.row);
    if (rule && (rule.inputTitle || rule.inputMessage)) {
      inputTip.hidden = false;
      inputTip.innerHTML = `${rule.inputTitle ? `<strong>${esc(rule.inputTitle)}:</strong> ` : ''}${esc(rule.inputMessage || '')}`;
    } else {
      inputTip.hidden = true;
      inputTip.innerHTML = '';
    }
  }

  function paintGrid() {
    const map = frames();
    const area = selArea();
    const filteredActive = hasActiveFilter();
    const critArea = defaultCriteriaRange ? parseArea(defaultCriteriaRange) : null;

    root?.querySelector('.sl2-filter-toggle')?.classList.toggle('on', filterButtonsOn);
    root?.querySelector('.sl2-circle-invalid')?.classList.toggle('on', showInvalidCircles);

    let html = '<thead><tr><th class="sl2-corner" aria-hidden="true"></th>';
    for (let c = 0; c < cols; c++) {
      const on = c >= area.c1 && c <= area.c2;
      html += `<th scope="col" class="sl2-col${on ? ' on' : ''}" data-col="${c}"${widths[colName(c)] ? ` style="min-width:${widths[colName(c)]}px"` : ''}>${colName(c)}</th>`;
    }
    html += '</tr></thead><tbody>';

    for (let r = 0; r < rows; r++) {
      const rowVisible = isRowVisible(r);
      const hasOutsideCriteria = critArea && r >= critArea.r1 && r <= critArea.r2;
      if (!rowVisible && !hasOutsideCriteria) continue;

      const isTableDataRow = table && r > table.r1 && r <= table.r2;
      const rowCls = [
        'sl2-row',
        r >= area.r1 && r <= area.r2 ? 'on' : '',
        filteredActive && isTableDataRow && rowVisible ? 'is-filtered' : '',
      ].filter(Boolean).join(' ');

      html += `<tr><th scope="row" class="${rowCls}" data-row="${r}">${r + 1}</th>`;
      for (let c = 0; c < cols; c++) {
        const key = addr(c, r);
        const hiddenInTableOnly = !rowVisible && hasOutsideCriteria && table && c >= table.c1 && c <= table.c2;
        const d = hiddenInTableOnly ? { text: '', cls: '' } : display(c, r);
        const f = map.get(key);
        const picked = c >= area.c1 && c <= area.c2 && r >= area.r1 && r <= area.r2;
        const isFilterHead = filterButtonsOn && table && r === table.r1 && c >= table.c1 && c <= table.c2;
        const hasColFlt = isFilterHead && Boolean(colFilters[c]);
        const cellRule = validationForCell(c, r);
        const isActiveCell = c === sel.col && r === sel.row;
        const hasListDropdown = Boolean(cellRule && cellRule.allow === 'list' && isActiveCell && !editing);
        const isInvalidCircled = Boolean(
          showInvalidCircles &&
          cellRule &&
          raw(c, r).trim() !== '' &&
          !validateCellValue(raw(c, r), cellRule)
        );

        const style = f ? ` style="--fr:${f.color};box-shadow:${[f.top ? 'inset 0 2px 0 var(--fr)' : '', f.bottom ? 'inset 0 -2px 0 var(--fr)' : '', f.left ? 'inset 2px 0 0 var(--fr)' : '', f.right ? 'inset -2px 0 0 var(--fr)' : ''].filter(Boolean).join(',')};background:color-mix(in srgb, var(--fr) 9%, transparent)"` : '';
        const cls = [
          'sl2-cell',
          d.cls,
          inAreas(bold, c, r) ? 'is-bold' : '',
          picked ? 'is-picked' : '',
          isActiveCell ? 'is-active' : '',
          clip && c >= clip.area.c1 && c <= clip.area.c2 && r >= clip.area.r1 && r <= clip.area.r2 ? 'is-clip' : '',
          filling?.to && inAreas([filling.to], c, r) ? 'is-fill' : '',
          !editing && c === area.c2 && r === area.r2 && !hasListDropdown ? 'has-fill' : '',
          isFilterHead ? 'has-filter-head' : '',
          hasListDropdown ? 'has-val-list' : '',
          isInvalidCircled ? 'is-invalid-circle' : '',
        ].filter(Boolean).join(' ');

        const handle = !editing && c === area.c2 && r === area.r2 && !hasListDropdown
          ? '<span class="sl2-fill" title="Издърпайте, за да копирате" aria-hidden="true"></span>'
          : '';
        const fltBtn = isFilterHead
          ? `<button type="button" class="sl2-flt-btn${hasColFlt ? ' is-active-flt' : ''}" data-flt-col="${c}" title="Филтър по колона ${esc(d.text || colName(c))}" aria-label="Филтър по колона ${esc(d.text || colName(c))}">${hasColFlt ? '▼' : '▾'}</button>`
          : '';
        let listUi = '';
        if (hasListDropdown && cellRule) {
          const items = parseListSource(cellRule.source);
          const menuOpen = openListCell === key;
          listUi = `<button type="button" class="sl2-list-btn" data-list-cell="${key}" title="Избор от списък" aria-label="Избор от списък">▼</button>` +
            (menuOpen && items.length
              ? `<div class="sl2-list-menu" role="listbox">${items.map(item => `<button type="button" class="sl2-list-opt" data-list-pick="${esc(item)}">${esc(item)}</button>`).join('')}</div>`
              : '');
        }

        html += `<td role="gridcell" class="${cls}" data-c="${c}" data-r="${r}" aria-selected="${picked}" aria-label="${key} ${esc(d.text)}"${style}>${esc(d.text)}${fltBtn}${listUi}${handle}</td>`;
      }
      html += '</tr>';
    }
    grid.innerHTML = html + '</tbody>';
    placeEditor();
  }

  function placeEditor() {
    const cell = editing ? grid.querySelector<HTMLElement>(`.sl2-cell[data-c="${sel.col}"][data-r="${sel.row}"]`) : null;
    if (!cell) { cellInput.hidden = true; return; }
    const box = cell.getBoundingClientRect(), outer = scroller.getBoundingClientRect();
    const left = box.left - outer.left + scroller.scrollLeft;
    cellInput.style.left = `${left}px`;
    cellInput.style.top = `${box.top - outer.top + scroller.scrollTop}px`;
    cellInput.style.height = `${box.height}px`;
    cellInput.style.width = `${Math.max(box.width, Math.min(cellInput.value.length * 9 + 28, scroller.scrollWidth - left))}px`;
    cellInput.hidden = false;
  }

  function explain() {
    const v = values[addr(sel.col, sel.row)];
    const text = raw(sel.col, sel.row);
    if (v != null && isErr(v)) return `<strong>${esc(v.err)}</strong> ${esc(ERRORS[v.err] || '')}`;
    if (isTextNumber(text)) return '<strong>Числото е записано като текст.</strong> Функциите AVERAGE и SUM не го включват.';
    if (hasActiveFilter() && table) {
      const total = table.r2 - table.r1;
      const shown = visibleTableRowNumbers().length;
      return `<strong>Активен филтър:</strong> Показани са <strong>${shown}</strong> от общо <strong>${total}</strong> записа (номерата на редовете са оцветени в синьо; скритите редове не са изтрити).`;
    }
    return '';
  }

  function paintBar() {
    nameBox.textContent = selArea().c1 === selArea().c2 && selArea().r1 === selArea().r2 ? addr(sel.col, sel.row) : `${addr(selArea().c1, selArea().r1)}:${addr(selArea().c2, selArea().r2)}`;
    if (!editing) input.value = raw(sel.col, sel.row);
    input.readOnly = inAreas(locked, sel.col, sel.row);
    paintColored();
    paintInputTip();
  }

  function paintGoals() {
    if (!goalsEl) return;
    const states = goals.map((g, i) => {
      if (g.check?.sticky && stickyMet.has(i)) return true;
      const ok = check(g.check);
      if (ok && g.check?.sticky) stickyMet.add(i);
      return ok;
    });
    goalsEl.innerHTML = `<p class="sl2-goals-title">Изпълнете:</p><ol>${goals.map((g, i) => `<li class="${states[i] ? 'is-met' : ''}"><span class="sl2-tick" aria-hidden="true">${i + 1}</span><span>${formatInline(g.text)}</span></li>`).join('')}</ol>`;
    const all = states.length > 0 && states.every(Boolean);
    doneEl.className = 'pil-feedback sl2-done' + (all ? ' ok' : '');
    doneEl.innerHTML = all ? `<strong>Задачата е изпълнена.</strong> ${formatInline(comp.done || '')}` : '';
  }

  function paint() {
    recalc();
    paintGrid();
    paintBar();
    status.innerHTML = explain();
    paintGoals();
  }

  // ----- goals -----

  function cellsOf(range: string): string[] {
    const area = parseArea(range);
    const out: string[] = [];
    if (area) eachCell(area, (c, r) => out.push(addr(c, r)));
    return out;
  }

  function checkValidationRuleMatch(want: any): boolean {
    const wantArea = parseArea(want.range);
    if (!wantArea) return false;
    const sampleRule = validationForCell(wantArea.c1, wantArea.r1);
    if (!sampleRule || sampleRule.allow !== want.allow) return false;
    if (want.operator && (sampleRule.operator || 'between') !== want.operator) return false;
    if (want.min != null && String(sampleRule.min ?? '').trim() !== String(want.min).trim()) return false;
    if (want.max != null && String(sampleRule.max ?? '').trim() !== String(want.max).trim()) return false;
    if (want.sourceItems) {
      const have = parseListSource(sampleRule.source).map(s => s.toLowerCase());
      const req = (want.sourceItems as string[]).map(s => s.toLowerCase());
      if (have.length !== req.length || !req.every(item => have.includes(item))) return false;
    }
    if (want.hasInputMessage && !(sampleRule.inputMessage && sampleRule.inputMessage.trim().length > 0)) return false;
    if (want.hasErrorMessage && !(sampleRule.errorMessage && sampleRule.errorMessage.trim().length > 0)) return false;
    if (want.errorStyle && (sampleRule.errorStyle || 'stop') !== want.errorStyle) return false;
    return true;
  }

  function check(rule: any): boolean {
    if (!rule) return false;
    if (rule.values && !Object.entries(rule.values).every(([key, want]) => {
      const v = valueAt(key);
      return typeof want === 'number' ? typeof v === 'number' && Math.abs(v - want) < (rule.tolerance ?? 0.005) : v === want;
    })) return false;
    if (rule.formula && !cellsOf(rule.formula.range).every(key => {
      const text = (sheet[key] || '').toUpperCase().replace(/\s+/g, '');
      if (!text.startsWith('=')) return false;
      if (rule.formula.has && !String(rule.formula.has).toUpperCase().split('|').some(h => text.includes(h))) return false;
      if (rule.formula.not && text.includes(String(rule.formula.not).toUpperCase())) return false;
      return true;
    })) return false;
    if (rule.noErrors && !cellsOf(rule.noErrors).every(key => { const v = valueAt(key); return v != null && !isErr(v); })) return false;
    if (rule.noTextNumbers && cellsOf(rule.noTextNumbers).some(key => isTextNumber(sheet[key] || ''))) return false;
    if (rule.order && !cellsOf(rule.order.range).every((key, i) => String(valueAt(key) ?? '') === String(rule.order.equals[i]))) return false;
    if (rule.filterMode === 'auto' && Object.keys(colFilters).length === 0) return false;
    if (rule.filterMode === 'advanced' && advancedFilterRows === null) return false;
    if (rule.visibleRows) {
      if (!hasActiveFilter()) return false;
      const shown = visibleTableRowNumbers();
      const expected = rule.visibleRows as number[];
      if (shown.length !== expected.length || !shown.every((r, i) => r === expected[i])) return false;
    }
    if (rule.validation && !checkValidationRuleMatch(rule.validation)) return false;
    if (rule.filledValidRange) {
      const area = parseArea(rule.filledValidRange);
      if (!area) return false;
      let ok = true;
      eachCell(area, (c, r) => {
        const txt = raw(c, r).trim();
        const vr = validationForCell(c, r);
        if (!txt || !validateCellValue(txt, vr)) ok = false;
      });
      if (!ok) return false;
    }
    if (rule.allValidInRange) {
      const area = parseArea(rule.allValidInRange);
      if (!area) return false;
      let ok = true;
      eachCell(area, (c, r) => {
        const txt = raw(c, r).trim();
        const vr = validationForCell(c, r);
        if (txt && !validateCellValue(txt, vr)) ok = false;
      });
      if (!ok) return false;
    }
    if (rule.circledInvalid && !everCircledInvalid) return false;
    return true;
  }

  // ----- editing & validation enforcement -----

  function remember() {
    history.push({ ...sheet });
    if (history.length > 60) history.shift();
  }

  function canEdit(c: number, r: number) {
    if (inAreas(locked, c, r)) { status.innerHTML = 'Клетката е заключена за редактиране.'; return false; }
    return true;
  }

  function applyCellValue(c: number, r: number, text: string, moveRow: number, moveCol: number) {
    const key = addr(c, r);
    remember();
    if (text === '') delete sheet[key];
    else sheet[key] = text.startsWith('=') ? '=' + text.slice(1).toUpperCase().replace(/\s+/g, '') : text;
    move(moveRow, moveCol, false);
  }

  function showValidationErrorAlert(c: number, r: number, invalidText: string, rule: ValidationRule, moveRow: number, moveCol: number) {
    const style: ValidationErrorStyle = rule.errorStyle || 'stop';
    const title = rule.errorTitle?.trim() || 'Microsoft Excel';
    const msg = rule.errorMessage?.trim() || 'Стойността, която въведохте, не е валидна. Потребител е ограничил стойностите, които могат да се въвеждат в тази клетка.';
    const icon = style === 'stop' ? '⛔' : style === 'warning' ? '⚠️' : 'ℹ️';
    const iconCls = style === 'stop' ? 'is-stop' : style === 'warning' ? 'is-warn' : 'is-info';
    const badgeCls = style === 'stop' ? 'is-stop' : style === 'warning' ? 'is-warning' : 'is-info';
    const badgeLabel = style === 'stop' ? 'Stop (Блокира)' : style === 'warning' ? 'Warning (Предупреждава)' : 'Information (Информира)';

    dialog.onclick = null;
    dialog.onchange = null;
    dialog.hidden = false;
    dialog.innerHTML = `
      <div class="sl2-win sl2-alert-win" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="sl2-win-title">${esc(title)} <span class="sl2-style-badge ${badgeCls}">${badgeLabel}</span></div>
        <div class="sl2-win-body">
          <div class="sl2-alert-body">
            <span class="sl2-alert-ico ${iconCls}" aria-hidden="true">${icon}</span>
            <div>
              <p><strong>${esc(msg)}</strong></p>
              ${style === 'warning' ? '<p class="sl2-alert-sub">Искате ли да продължите въпреки невалидната стойност? (Continue?)</p>' : ''}
              ${style === 'stop' ? '<p class="sl2-alert-sub">Стилът <strong>Stop</strong> не допуска записване на невалидната стойност в клетката.</p>' : ''}
              ${style === 'information' ? '<p class="sl2-alert-sub">Стилът <strong>Information</strong> уведомява оператора, но приема стойността при натискане на OK.</p>' : ''}
            </div>
          </div>
        </div>
        <div class="sl2-win-buttons">
          ${style === 'stop'
            ? `<button type="button" class="pc-btn primary sl2-val-retry">Retry</button><button type="button" class="pc-btn sl2-val-cancel">Cancel</button>`
            : style === 'warning'
              ? `<button type="button" class="pc-btn sl2-val-yes">Yes</button><button type="button" class="pc-btn primary sl2-val-no">No</button><button type="button" class="pc-btn sl2-val-cancel">Cancel</button>`
              : `<button type="button" class="pc-btn primary sl2-val-ok">OK</button><button type="button" class="pc-btn sl2-val-cancel">Cancel</button>`}
        </div>
      </div>`;

    dialog.onclick = e => {
      const btn = (e.target as Element).closest('button');
      if (!btn) return;
      if (btn.classList.contains('sl2-val-retry') || btn.classList.contains('sl2-val-no')) {
        dialog.hidden = true;
        sel = { col: c, row: r };
        anchor = { ...sel };
        startEdit(invalidText);
      } else if (btn.classList.contains('sl2-val-yes') || btn.classList.contains('sl2-val-ok')) {
        dialog.hidden = true;
        applyCellValue(c, r, invalidText, moveRow, moveCol);
        grid.focus();
      } else if (btn.classList.contains('sl2-val-cancel')) {
        dialog.hidden = true;
        paint();
        grid.focus();
      }
    };
  }

  function commit(moveRow: number, moveCol: number) {
    if (!editing) return;
    editing = false;
    const text = input.value.trim();
    const targetCol = sel.col, targetRow = sel.row;
    if (text !== raw(targetCol, targetRow) && canEdit(targetCol, targetRow)) {
      const rule = validationForCell(targetCol, targetRow);
      if (rule && !validateCellValue(text, rule)) {
        showValidationErrorAlert(targetCol, targetRow, text, rule, moveRow, moveCol);
        return;
      }
      applyCellValue(targetCol, targetRow, text, moveRow, moveCol);
      return;
    }
    move(moveRow, moveCol, false);
  }

  function move(dRow: number, dCol: number, extend: boolean) {
    openListCell = null;
    let nextRow = sel.row + dRow;
    const step = dRow >= 0 ? 1 : -1;
    while (nextRow >= 0 && nextRow < rows && !isRowVisible(nextRow) && dRow !== 0) {
      nextRow += step;
    }
    if (nextRow < 0 || nextRow >= rows) nextRow = sel.row;
    sel = { col: Math.max(0, Math.min(cols - 1, sel.col + dCol)), row: Math.max(0, Math.min(rows - 1, nextRow)) };
    if (!extend) anchor = { ...sel };
    paint();
  }

  function copy() {
    clip = { col: selArea().c1, row: selArea().r1, area: selArea() };
    status.innerHTML = `Копирано: ${addr(clip.area.c1, clip.area.r1)}${clip.area.c1 !== clip.area.c2 || clip.area.r1 !== clip.area.r2 ? ':' + addr(clip.area.c2, clip.area.r2) : ''}. Поставя се с <code>Ctrl+V</code>.`;
    paintGrid();
  }

  // Repeats the source cells over the target; each copy moves its addresses by its own distance
  function pour(from: Area, to: Area, origin: Area, keep?: Area) {
    const w = from.c2 - from.c1 + 1, h = from.r2 - from.r1 + 1;
    const mod = (n: number, m: number) => ((n % m) + m) % m;
    const source = { ...sheet };
    let blocked = false;
    remember();
    eachCell(to, (c, r) => {
      if (c >= cols || r >= rows || (keep && inAreas([keep], c, r))) return;
      if (inAreas(locked, c, r)) { blocked = true; return; }
      const sc = from.c1 + mod(c - origin.c1, w), sr = from.r1 + mod(r - origin.r1, h);
      const text = source[addr(sc, sr)] ?? '';
      const out = text.startsWith('=') ? shiftFormula(text, r - sr, c - sc, cols, rows) : text;
      if (out === '') delete sheet[addr(c, r)]; else sheet[addr(c, r)] = out;
    });
    paint();
    if (blocked) status.innerHTML = 'Заключените клетки не са променени.';
  }

  function paste() {
    if (!clip) { status.innerHTML = 'Първо копирайте клетка с <code>Ctrl+C</code>.'; return; }
    const target = selArea();
    const w = clip.area.c2 - clip.area.c1 + 1, h = clip.area.r2 - clip.area.r1 + 1;
    const to = target.c2 - target.c1 + 1 >= w && target.r2 - target.r1 + 1 >= h ? target : { c1: target.c1, r1: target.r1, c2: target.c1 + w - 1, r2: target.r1 + h - 1 };
    pour(clip.area, to, to);
  }

  function selectArea(a: Area) {
    sel = { col: a.c1, row: a.r1 };
    anchor = { col: a.c2, row: a.r2 };
  }

  function fill(from: Area, to: Area) {
    selectArea(to);
    pour(from, to, from, from);
  }

  function fillToEnd() {
    const from = selArea();
    const side = [from.c1 - 1, from.c2 + 1].find(c => c >= 0 && c < cols && raw(c, from.r2 + 1) !== '');
    if (side === undefined) return;
    let end = from.r2;
    while (end + 1 < rows && raw(side, end + 1) !== '') end++;
    fill(from, { ...from, r2: end });
  }

  function fillTarget(from: Area, c: number, r: number): Area | null {
    const dr = r > from.r2 ? r - from.r2 : r < from.r1 ? r - from.r1 : 0;
    const dc = c > from.c2 ? c - from.c2 : c < from.c1 ? c - from.c1 : 0;
    if (!dr && !dc) return null;
    return Math.abs(dr) >= Math.abs(dc) ? { ...from, r1: Math.min(from.r1, r), r2: Math.max(from.r2, r) } : { ...from, c1: Math.min(from.c1, c), c2: Math.max(from.c2, c) };
  }

  // ----- sorting -----

  function compare(a: Value, b: Value, level: Level) {
    if (level.order === 'custom') {
      const list = customLists[level.list] || [];
      const ia = list.indexOf(String(a ?? '')), ib = list.indexOf(String(b ?? ''));
      return (ia < 0 ? 1e9 : ia) - (ib < 0 ? 1e9 : ib);
    }
    const blankA = a == null || a === '', blankB = b == null || b === '';
    if (blankA || blankB) return blankA === blankB ? 0 : blankA ? 1 : -1;
    let d: number;
    if (typeof a === 'number' && typeof b === 'number') d = a - b;
    else if (typeof a === 'number') d = -1;
    else if (typeof b === 'number') d = 1;
    else d = String(isErr(a) ? a.err : a).localeCompare(String(isErr(b) ? b.err : b), 'bg');
    return level.order === 'desc' ? -d : d;
  }

  function sortRows(area: Area, levels: Level[], headers: boolean, onlyCols?: Area) {
    const first = headers ? area.r1 + 1 : area.r1;
    const span = onlyCols || area;
    const order: number[] = [];
    for (let r = first; r <= area.r2; r++) order.push(r);
    const keyed = order.map(r => ({ r, keys: levels.map(l => values[addr(l.col, r)] ?? null) }));
    keyed.sort((x, y) => {
      for (let i = 0; i < levels.length; i++) { const d = compare(x.keys[i], y.keys[i], levels[i]); if (d) return d; }
      return x.r - y.r;
    });
    const source = { ...sheet };
    remember();
    keyed.forEach((item, i) => {
      const to = first + i;
      for (let c = span.c1; c <= span.c2; c++) {
        const text = source[addr(c, item.r)] ?? '';
        const out = text.startsWith('=') ? shiftFormula(text, to - item.r, 0, cols, rows) : text;
        if (out === '') delete sheet[addr(c, to)]; else sheet[addr(c, to)] = out;
      }
    });
    paint();
  }

  function quickSort(order: 'asc' | 'desc') {
    if (!table) return;
    const area = selArea();
    const many = area.r2 > area.r1 || area.c2 > area.c1;
    if (many && area.c1 === area.c2 && (table.c1 < area.c1 || table.c2 > area.c1)) { warn(order, area); return; }
    sortRows(table, [{ col: sel.col, order, list: 0 }], true);
    status.innerHTML = `Таблицата е сортирана по колона ${colName(sel.col)}.`;
  }

  function warn(order: 'asc' | 'desc', area: Area) {
    dialog.onclick = null;
    dialog.onchange = null;
    dialog.hidden = false;
    dialog.innerHTML = `
      <div class="sl2-win" role="dialog" aria-modal="true" aria-label="Sort Warning">
        <div class="sl2-win-title">Sort Warning</div>
        <div class="sl2-win-body">
          <p>Microsoft Excel found data next to your selection. Since you have not selected this data, it will not be sorted.</p>
          <p class="sl2-win-q">What do you want to do?</p>
          <label><input type="radio" name="${esc(comp.id)}-warn" value="expand" checked> Expand the selection</label>
          <label><input type="radio" name="${esc(comp.id)}-warn" value="current"> Continue with the current selection</label>
        </div>
        <div class="sl2-win-buttons"><button type="button" class="pc-btn primary sl2-warn-ok">Sort</button><button type="button" class="pc-btn sl2-win-cancel">Cancel</button></div>
      </div>`;
    dialog.querySelector<HTMLElement>('.sl2-warn-ok')!.focus();
    dialog.querySelector('.sl2-warn-ok')!.addEventListener('click', () => {
      const choice = dialog.querySelector<HTMLInputElement>('input:checked')!.value;
      dialog.hidden = true;
      if (choice === 'expand') {
        sortRows(table!, [{ col: area.c1, order, list: 0 }], true);
        status.innerHTML = 'Маркираната област е разширена и е сортирана цялата таблица.';
      } else {
        sortRows({ c1: area.c1, c2: area.c1, r1: Math.max(area.r1, table!.r1), r2: Math.min(area.r2, table!.r2) }, [{ col: area.c1, order, list: 0 }], area.r1 <= table!.r1, { c1: area.c1, c2: area.c1, r1: 0, r2: 0 });
        status.innerHTML = 'Сортирана е само колона ' + colName(area.c1) + ' и стойностите в нея вече не отговарят на имената. Отменете с <code>Ctrl+Z</code>.';
      }
      grid.focus();
    });
  }

  function sortDialog() {
    if (!table) return;
    const header = (c: number) => raw(c, table.r1) || `Column ${colName(c)}`;
    const columns = Array.from({ length: table.c2 - table.c1 + 1 }, (_, i) => table.c1 + i);
    let levels: Level[] = [{ col: sel.col >= table.c1 && sel.col <= table.c2 ? sel.col : table.c1, order: 'asc', list: 0 }];
    let headers = true;
    const orderOptions = (l: Level) => {
      const numeric = typeof values[addr(l.col, table.r1 + 1)] === 'number';
      const opts: Array<[string, string]> = numeric
        ? [['asc', 'Smallest to Largest'], ['desc', 'Largest to Smallest']]
        : [['asc', 'A to Z'], ['desc', 'Z to A']];
      customLists.forEach((list, i) => opts.push([`custom-${i}`, list.join(', ')]));
      const now = l.order === 'custom' ? `custom-${l.list}` : l.order;
      return opts.map(([v, t]) => `<option value="${esc(v)}"${v === now ? ' selected' : ''}>${esc(t)}</option>`).join('');
    };
    const draw = () => {
      dialog.hidden = false;
      dialog.innerHTML = `
        <div class="sl2-win sl2-sortwin" role="dialog" aria-modal="true" aria-label="Sort">
          <div class="sl2-win-title">Sort</div>
          <div class="sl2-win-body">
            <div class="sl2-sort-tools">
              <button type="button" class="pc-btn sl2-add">Add Level</button>
              <button type="button" class="pc-btn sl2-del"${levels.length < 2 ? ' disabled' : ''}>Delete Level</button>
              <label class="sl2-headers"><input type="checkbox" class="sl2-has-headers"${headers ? ' checked' : ''}> My data has headers</label>
            </div>
            <div class="sl2-levels">
              <div class="sl2-level sl2-level-head"><span></span><span>Column</span><span>Sort On</span><span>Order</span></div>
              ${levels.map((l, i) => `
                <div class="sl2-level" data-i="${i}">
                  <span>${i === 0 ? 'Sort by' : 'Then by'}</span>
                  <select class="sl2-level-col" aria-label="${i === 0 ? 'Sort by' : 'Then by'}">${columns.map(c => `<option value="${c}"${c === l.col ? ' selected' : ''}>${esc(headers ? header(c) : `Column ${colName(c)}`)}</option>`).join('')}</select>
                  <select class="sl2-level-on" aria-label="Sort On" disabled><option>Cell Values</option></select>
                  <select class="sl2-level-order" aria-label="Order">${orderOptions(l)}</select>
                </div>`).join('')}
            </div>
          </div>
          <div class="sl2-win-buttons"><button type="button" class="pc-btn primary sl2-sort-ok">OK</button><button type="button" class="pc-btn sl2-win-cancel">Cancel</button></div>
        </div>`;
    };
    draw();
    dialog.onchange = e => {
      const t = e.target as HTMLElement;
      const row = t.closest<HTMLElement>('.sl2-level');
      if (t.classList.contains('sl2-has-headers')) { headers = (t as HTMLInputElement).checked; draw(); return; }
      if (!row) return;
      const l = levels[Number(row.dataset.i)];
      if (t.classList.contains('sl2-level-col')) { l.col = Number((t as HTMLSelectElement).value); l.order = 'asc'; draw(); }
      if (t.classList.contains('sl2-level-order')) {
        const v = (t as HTMLSelectElement).value;
        if (v.startsWith('custom-')) { l.order = 'custom'; l.list = Number(v.slice(7)); } else l.order = v as 'asc' | 'desc';
      }
    };
    dialog.onclick = e => {
      const t = (e.target as Element).closest('button');
      if (!t) return;
      if (t.classList.contains('sl2-add')) { levels.push({ col: columns.find(c => !levels.some(l => l.col === c)) ?? columns[0], order: 'asc', list: 0 }); draw(); }
      if (t.classList.contains('sl2-del')) { levels.pop(); draw(); }
      if (t.classList.contains('sl2-sort-ok')) {
        dialog.hidden = true;
        sortRows(table, levels, headers);
        status.innerHTML = `Таблицата е сортирана по ${levels.map(l => `„${esc(header(l.col))}“`).join(' и по ')}.`;
        grid.focus();
      }
    };
  }

  // ----- AutoFilter & Custom AutoFilter -----

  function columnFilterDialog(col: number) {
    if (!table) return;
    const colHeader = raw(col, table.r1) || colName(col);
    const existing = colFilters[col];
    const uniqueValues: string[] = [];
    for (let r = table.r1 + 1; r <= table.r2; r++) {
      const v = values[addr(col, r)];
      const txt = v == null || isErr(v) ? raw(col, r).trim() : String(v).trim();
      if (!uniqueValues.includes(txt)) uniqueValues.push(txt);
    }
    uniqueValues.sort((a, b) => {
      const na = Number(a.replace(',', '.')), nb = Number(b.replace(',', '.'));
      if (!isNaN(na) && !isNaN(nb)) return na - nb;
      return a.localeCompare(b, 'bg');
    });

    let activeTab: 'custom' | 'values' = existing?.kind === 'values' ? 'values' : 'custom';
    let op1: FilterOp = existing?.kind === 'custom' ? existing.op1 : 'gt';
    let val1: string = existing?.kind === 'custom' ? existing.val1 : '';
    let logic: 'and' | 'or' = existing?.kind === 'custom' ? existing.logic : 'and';
    let op2: FilterOp = existing?.kind === 'custom' ? (existing.op2 || '') : '';
    let val2: string = existing?.kind === 'custom' ? (existing.val2 || '') : '';
    let checkedValues = new Set<string>(existing?.kind === 'values' ? existing.allowed : uniqueValues);

    const opOptions = (selected: FilterOp) =>
      FILTER_OPS.map(([v, label]) => `<option value="${esc(v)}"${v === selected ? ' selected' : ''}>${esc(label)}</option>`).join('');

    const draw = () => {
      dialog.hidden = false;
      const allChecked = uniqueValues.every(v => checkedValues.has(v));
      dialog.innerHTML = `
        <div class="sl2-win" role="dialog" aria-modal="true" aria-label="Custom AutoFilter - ${esc(colHeader)}">
          <div class="sl2-win-title">AutoFilter: ${esc(colHeader)} (${colName(col)})</div>
          <div class="sl2-tabs" role="tablist">
            <button type="button" class="sl2-tab${activeTab === 'custom' ? ' on' : ''}" data-flt-tab="custom">Custom AutoFilter (По условие)</button>
            <button type="button" class="sl2-tab${activeTab === 'values' ? ' on' : ''}" data-flt-tab="values">Списък със стойности (${uniqueValues.length})</button>
          </div>
          <div class="sl2-win-body">
            ${activeTab === 'custom' ? `
              <p class="sl2-win-q">Show rows where <strong>${esc(colHeader)}</strong>:</p>
              <div class="sl2-flt-row">
                <select class="sl2-cf-op1" aria-label="Първи оператор за ${esc(colHeader)}">${opOptions(op1)}</select>
                <input type="text" class="sl2-cf-val1" value="${esc(val1)}" placeholder="Стойност (напр. 200000 или 50)" aria-label="Първа стойност">
              </div>
              <div class="sl2-flt-logic" role="radiogroup" aria-label="Логическа връзка">
                <label><input type="radio" name="${esc(comp.id)}-cf-logic" value="and"${logic === 'and' ? ' checked' : ''}> <strong>And</strong> („и“ - и двете условия едновременно)</label>
                <label><input type="radio" name="${esc(comp.id)}-cf-logic" value="or"${logic === 'or' ? ' checked' : ''}> <strong>Or</strong> („или“ - поне едно от условията)</label>
              </div>
              <div class="sl2-flt-row">
                <select class="sl2-cf-op2" aria-label="Втори оператор за ${esc(colHeader)}">${opOptions(op2)}</select>
                <input type="text" class="sl2-cf-val2" value="${esc(val2)}" placeholder="Втора граница (по избор)" aria-label="Втора стойност">
              </div>
              <p class="sl2-flt-hint">Използвайте <code>?</code> за произволен единичен знак и <code>*</code> за поредица от знаци.</p>
            ` : `
              <div class="sl2-val-list-box">
                <label class="sl2-val-all"><input type="checkbox" class="sl2-vf-all"${allChecked ? ' checked' : ''}> <strong>(Select All)</strong></label>
                <div class="sl2-val-items">
                  ${uniqueValues.map((v, idx) => `
                    <label><input type="checkbox" class="sl2-vf-item" data-val-idx="${idx}"${checkedValues.has(v) ? ' checked' : ''}> ${esc(v || '(Празни)')}</label>
                  `).join('')}
                </div>
              </div>
            `}
          </div>
          <div class="sl2-win-buttons">
            <button type="button" class="pc-btn sl2-cf-clear">Clear Filter</button>
            <button type="button" class="pc-btn primary sl2-cf-ok">OK</button>
            <button type="button" class="pc-btn sl2-win-cancel">Cancel</button>
          </div>
        </div>`;
    };

    draw();

    const syncInputs = () => {
      if (activeTab === 'custom') {
        const op1El = dialog.querySelector<HTMLSelectElement>('.sl2-cf-op1');
        const val1El = dialog.querySelector<HTMLInputElement>('.sl2-cf-val1');
        const op2El = dialog.querySelector<HTMLSelectElement>('.sl2-cf-op2');
        const val2El = dialog.querySelector<HTMLInputElement>('.sl2-cf-val2');
        const logicEl = dialog.querySelector<HTMLInputElement>('input[name$="-cf-logic"]:checked');
        if (op1El) op1 = op1El.value as FilterOp;
        if (val1El) val1 = val1El.value;
        if (op2El) op2 = op2El.value as FilterOp;
        if (val2El) val2 = val2El.value;
        if (logicEl) logic = logicEl.value as 'and' | 'or';
      }
    };

    dialog.onchange = e => {
      const t = e.target as HTMLElement;
      syncInputs();
      if (t.classList.contains('sl2-vf-all')) {
        const on = (t as HTMLInputElement).checked;
        checkedValues = on ? new Set(uniqueValues) : new Set();
        draw();
      } else if (t.classList.contains('sl2-vf-item')) {
        const idx = Number(t.dataset.valIdx);
        const val = uniqueValues[idx];
        if ((t as HTMLInputElement).checked) checkedValues.add(val);
        else checkedValues.delete(val);
        const allBox = dialog.querySelector<HTMLInputElement>('.sl2-vf-all');
        if (allBox) allBox.checked = uniqueValues.every(v => checkedValues.has(v));
      }
    };

    dialog.onclick = e => {
      const btn = (e.target as Element).closest('button');
      if (!btn) return;
      if (btn.dataset.fltTab) {
        syncInputs();
        activeTab = btn.dataset.fltTab as 'custom' | 'values';
        draw();
        return;
      }
      if (btn.classList.contains('sl2-cf-clear')) {
        delete colFilters[col];
        advancedFilterRows = null;
        dialog.hidden = true;
        paint();
        grid.focus();
        return;
      }
      if (btn.classList.contains('sl2-cf-ok')) {
        syncInputs();
        advancedFilterRows = null;
        if (activeTab === 'custom') {
          if (!op1 || val1.trim() === '') {
            delete colFilters[col];
          } else {
            colFilters[col] = {
              kind: 'custom',
              op1,
              val1: val1.trim(),
              logic,
              op2: op2 && val2.trim() !== '' ? op2 : undefined,
              val2: op2 && val2.trim() !== '' ? val2.trim() : undefined,
            };
          }
        } else {
          if (checkedValues.size === uniqueValues.length) {
            delete colFilters[col];
          } else {
            colFilters[col] = { kind: 'values', allowed: Array.from(checkedValues) };
          }
        }
        dialog.hidden = true;
        paint();
        grid.focus();
      }
    };
  }

  // ----- Advanced Filter -----

  function advancedFilterDialog() {
    if (!table) return;
    dialog.onclick = null;
    dialog.onchange = null;
    dialog.hidden = false;

    const critPreview = () => {
      const cArea = parseArea(lastCriteriaRangeText);
      if (!cArea) return '';
      const headers: string[] = [];
      for (let c = cArea.c1; c <= cArea.c2; c++) headers.push(raw(c, cArea.r1) || colName(c));
      const rowsHtml: string[] = [];
      for (let r = cArea.r1 + 1; r <= cArea.r2; r++) {
        const cells: string[] = [];
        for (let c = cArea.c1; c <= cArea.c2; c++) cells.push(raw(c, r));
        rowsHtml.push(`<tr>${cells.map(v => `<td>${esc(v || '-')}</td>`).join('')}</tr>`);
      }
      return `<div class="sl2-flt-hint">Текущи условия в <strong>${esc(lastCriteriaRangeText)}</strong>:
        <table class="ca-table" style="margin-top:6px;font-size:0.8rem"><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rowsHtml.join('')}</tbody></table>
      </div>`;
    };

    dialog.innerHTML = `
      <div class="sl2-win" role="dialog" aria-modal="true" aria-label="Advanced Filter">
        <div class="sl2-win-title">Advanced Filter</div>
        <div class="sl2-win-body">
          <div class="sl2-adv-group">
            <p class="sl2-win-q">Action</p>
            <label><input type="radio" name="${esc(comp.id)}-adv-act" value="inplace" checked> Filter the list, in-place</label>
            <label><input type="radio" name="${esc(comp.id)}-adv-act" value="copy" disabled> Copy to another location</label>
          </div>
          <div class="sl2-form-grid">
            <label for="${esc(comp.id)}-adv-list">List range:</label>
            <input id="${esc(comp.id)}-adv-list" type="text" class="sl2-adv-list" value="${esc(lastListRangeText)}" placeholder="A1:E15">
            <label for="${esc(comp.id)}-adv-crit">Criteria range:</label>
            <input id="${esc(comp.id)}-adv-crit" type="text" class="sl2-adv-crit" value="${esc(lastCriteriaRangeText)}" placeholder="G1:J2">
          </div>
          ${critPreview()}
          <label class="sl2-adv-uniq"><input type="checkbox" class="sl2-adv-unique"> Unique records only</label>
        </div>
        <div class="sl2-win-buttons">
          <button type="button" class="pc-btn primary sl2-adv-ok">OK</button>
          <button type="button" class="pc-btn sl2-win-cancel">Cancel</button>
        </div>
      </div>`;

    dialog.onclick = e => {
      const btn = (e.target as Element).closest('button');
      if (!btn || !btn.classList.contains('sl2-adv-ok')) return;
      const listTxt = dialog.querySelector<HTMLInputElement>('.sl2-adv-list')!.value.trim().replace(/\$/g, '');
      const critTxt = dialog.querySelector<HTMLInputElement>('.sl2-adv-crit')!.value.trim().replace(/\$/g, '');
      const listArea = parseArea(listTxt);
      const critArea = parseArea(critTxt);
      if (!listArea || !critArea || critArea.r2 <= critArea.r1) {
        status.innerHTML = '<strong>Грешка в диапазоните:</strong> Посочете валиден основен диапазон (напр. A1:E15) и диапазон с критерии с поне един ред под заглавията (напр. G1:J2).';
        dialog.hidden = true;
        return;
      }
      lastListRangeText = listTxt;
      lastCriteriaRangeText = critTxt;

      const critHeaders: string[] = [];
      for (let c = critArea.c1; c <= critArea.c2; c++) {
        critHeaders.push(raw(c, critArea.r1).trim());
      }

      const critRows: string[][] = [];
      for (let r = critArea.r1 + 1; r <= critArea.r2; r++) {
        const rowCells: string[] = [];
        for (let c = critArea.c1; c <= critArea.c2; c++) {
          rowCells.push(raw(c, r).trim());
        }
        if (rowCells.some(Boolean)) critRows.push(rowCells);
      }

      colFilters = {};
      const matched = new Set<number>();
      for (let r = listArea.r1 + 1; r <= listArea.r2; r++) {
        const rowMap: Record<string, string | number | null> = {};
        for (let c = listArea.c1; c <= listArea.c2; c++) {
          const h = raw(c, listArea.r1).trim();
          const v = values[addr(c, r)];
          rowMap[h] = v == null || isErr(v) ? raw(c, r).trim() : v;
        }
        const ok = critRows.length === 0 || critRows.some(cr => matchAdvancedCriteriaRow(rowMap, critHeaders, cr));
        if (ok) matched.add(r);
      }
      advancedFilterRows = matched;
      dialog.hidden = true;
      paint();
      grid.focus();
    };
  }

  // ----- Data Validation Dialog -----

  function dataValidationDialog() {
    const targetRange = defaultValidationRangeForSelection();
    const existing = validationForCell(sel.col, sel.row);

    let tab: 'settings' | 'input' | 'error' = 'settings';
    let rangeText = existing?.range || targetRange;
    let allow: ValidationAllow = existing?.allow || 'any';
    let operator: ValidationDataOp = existing?.operator || 'between';
    let minVal = existing?.min ?? '';
    let maxVal = existing?.max ?? '';
    let sourceVal = existing?.source ?? '';
    let ignoreBlank = existing?.ignoreBlank !== false;
    let inputTitle = existing?.inputTitle ?? '';
    let inputMessage = existing?.inputMessage ?? '';
    let errorStyle: ValidationErrorStyle = existing?.errorStyle || 'stop';
    let errorTitle = existing?.errorTitle ?? '';
    let errorMessage = existing?.errorMessage ?? '';

    const syncForm = () => {
      const rEl = dialog.querySelector<HTMLInputElement>('.sl2-dv-range');
      if (rEl) rangeText = rEl.value.trim().toUpperCase();
      if (tab === 'settings') {
        const aEl = dialog.querySelector<HTMLSelectElement>('.sl2-dv-allow');
        const oEl = dialog.querySelector<HTMLSelectElement>('.sl2-dv-op');
        const minEl = dialog.querySelector<HTMLInputElement>('.sl2-dv-min');
        const maxEl = dialog.querySelector<HTMLInputElement>('.sl2-dv-max');
        const srcEl = dialog.querySelector<HTMLInputElement>('.sl2-dv-source');
        const ibEl = dialog.querySelector<HTMLInputElement>('.sl2-dv-blank');
        if (aEl) allow = aEl.value as ValidationAllow;
        if (oEl) operator = oEl.value as ValidationDataOp;
        if (minEl) minVal = minEl.value;
        if (maxEl) maxVal = maxEl.value;
        if (srcEl) sourceVal = srcEl.value;
        if (ibEl) ignoreBlank = ibEl.checked;
      } else if (tab === 'input') {
        const itEl = dialog.querySelector<HTMLInputElement>('.sl2-dv-ititle');
        const imEl = dialog.querySelector<HTMLTextAreaElement>('.sl2-dv-imsg');
        if (itEl) inputTitle = itEl.value;
        if (imEl) inputMessage = imEl.value;
      } else if (tab === 'error') {
        const esEl = dialog.querySelector<HTMLSelectElement>('.sl2-dv-estyle');
        const etEl = dialog.querySelector<HTMLInputElement>('.sl2-dv-etitle');
        const emEl = dialog.querySelector<HTMLTextAreaElement>('.sl2-dv-emsg');
        if (esEl) errorStyle = esEl.value as ValidationErrorStyle;
        if (etEl) errorTitle = etEl.value;
        if (emEl) errorMessage = emEl.value;
      }
    };

    const draw = () => {
      dialog.hidden = false;
      const needsNumericOp = allow === 'whole' || allow === 'decimal' || allow === 'textLength';
      const needsTwoBounds = needsNumericOp && (operator === 'between' || operator === 'notBetween');
      const minLabel = needsTwoBounds ? 'Minimum:' : operator === 'greaterThan' || operator === 'greaterOrEqual' ? 'Minimum:' : operator === 'lessThan' || operator === 'lessOrEqual' ? 'Maximum:' : 'Value:';

      dialog.innerHTML = `
        <div class="sl2-win" role="dialog" aria-modal="true" aria-label="Data Validation">
          <div class="sl2-win-title">Data Validation</div>
          <div class="sl2-tabs" role="tablist">
            <button type="button" class="sl2-tab${tab === 'settings' ? ' on' : ''}" data-dv-tab="settings">Settings</button>
            <button type="button" class="sl2-tab${tab === 'input' ? ' on' : ''}" data-dv-tab="input">Input Message</button>
            <button type="button" class="sl2-tab${tab === 'error' ? ' on' : ''}" data-dv-tab="error">Error Alert</button>
          </div>
          <div class="sl2-win-body">
            <div class="sl2-form-grid">
              <label for="${esc(comp.id)}-dv-range">Applies to range:</label>
              <input id="${esc(comp.id)}-dv-range" type="text" class="sl2-dv-range" value="${esc(rangeText)}" placeholder="D2:D8">
            </div>
            ${tab === 'settings' ? `
              <p class="sl2-win-q">Validation criteria</p>
              <div class="sl2-form-grid">
                <label for="${esc(comp.id)}-dv-allow">Allow:</label>
                <select id="${esc(comp.id)}-dv-allow" class="sl2-dv-allow">
                  ${VALIDATION_ALLOW_OPTS.map(([v, l]) => `<option value="${esc(v)}"${v === allow ? ' selected' : ''}>${esc(l)}</option>`).join('')}
                </select>
                ${needsNumericOp ? `
                  <label for="${esc(comp.id)}-dv-op">Data:</label>
                  <select id="${esc(comp.id)}-dv-op" class="sl2-dv-op">
                    ${VALIDATION_DATA_OPS.map(([v, l]) => `<option value="${esc(v)}"${v === operator ? ' selected' : ''}>${esc(l)}</option>`).join('')}
                  </select>
                  <label for="${esc(comp.id)}-dv-min">${minLabel}</label>
                  <input id="${esc(comp.id)}-dv-min" type="text" class="sl2-dv-min" value="${esc(minVal)}" placeholder="напр. 1 или 1000">
                  ${needsTwoBounds ? `
                    <label for="${esc(comp.id)}-dv-max">Maximum:</label>
                    <input id="${esc(comp.id)}-dv-max" type="text" class="sl2-dv-max" value="${esc(maxVal)}" placeholder="напр. 30">
                  ` : ''}
                ` : ''}
                ${allow === 'list' ? `
                  <label for="${esc(comp.id)}-dv-source">Source:</label>
                  <input id="${esc(comp.id)}-dv-source" type="text" class="sl2-dv-source" value="${esc(sourceVal)}" placeholder="Учебник; Химикал; Бележник">
                ` : ''}
              </div>
              <label><input type="checkbox" class="sl2-dv-blank"${ignoreBlank ? ' checked' : ''}> Ignore blank (Игнорирай празни клетки)</label>
              ${allow === 'list' ? '<p class="sl2-flt-hint">Въведете позволените стойности в полето <strong>Source</strong>, разделени с точка и запетая или запетая, без кавички.</p>' : ''}
            ` : tab === 'input' ? `
              <p class="sl2-win-q">When cell is selected, show this input message:</p>
              <div class="sl2-form-grid">
                <label for="${esc(comp.id)}-dv-ititle">Title:</label>
                <input id="${esc(comp.id)}-dv-ititle" type="text" class="sl2-dv-ititle" value="${esc(inputTitle)}" placeholder="напр. Дата на получаване">
                <label for="${esc(comp.id)}-dv-imsg">Input message:</label>
                <textarea id="${esc(comp.id)}-dv-imsg" class="sl2-dv-imsg" rows="3" placeholder="напр. Въведете дата от 1 до 30">${esc(inputMessage)}</textarea>
              </div>
            ` : `
              <p class="sl2-win-q">When user enters invalid data, show this error alert:</p>
              <div class="sl2-form-grid">
                <label for="${esc(comp.id)}-dv-estyle">Style:</label>
                <select id="${esc(comp.id)}-dv-estyle" class="sl2-dv-estyle">
                  <option value="stop"${errorStyle === 'stop' ? ' selected' : ''}>Stop (Спира и блокира невалидната стойност)</option>
                  <option value="warning"${errorStyle === 'warning' ? ' selected' : ''}>Warning (Предупреждава с избор Yes / No / Cancel)</option>
                  <option value="information"${errorStyle === 'information' ? ' selected' : ''}>Information (Информира с бутони OK / Cancel)</option>
                </select>
                <label for="${esc(comp.id)}-dv-etitle">Title:</label>
                <input id="${esc(comp.id)}-dv-etitle" type="text" class="sl2-dv-etitle" value="${esc(errorTitle)}" placeholder="напр. Грешка">
                <label for="${esc(comp.id)}-dv-emsg">Error message:</label>
                <textarea id="${esc(comp.id)}-dv-emsg" class="sl2-dv-emsg" rows="3" placeholder="напр. Въведете вярна дата">${esc(errorMessage)}</textarea>
              </div>
            `}
          </div>
          <div class="sl2-win-buttons">
            <button type="button" class="pc-btn sl2-dv-clear">Clear All</button>
            <button type="button" class="pc-btn primary sl2-dv-ok">OK</button>
            <button type="button" class="pc-btn sl2-win-cancel">Cancel</button>
          </div>
        </div>`;
    };

    draw();

    dialog.onchange = e => {
      const t = e.target as HTMLElement;
      syncForm();
      if (t.classList.contains('sl2-dv-allow') || t.classList.contains('sl2-dv-op')) {
        draw();
      }
    };

    dialog.onclick = e => {
      const btn = (e.target as Element).closest('button');
      if (!btn) return;
      if (btn.dataset.dvTab) {
        syncForm();
        tab = btn.dataset.dvTab as 'settings' | 'input' | 'error';
        draw();
        return;
      }
      if (btn.classList.contains('sl2-dv-clear')) {
        syncForm();
        validationRules = validationRules.filter(r => r.range.toUpperCase() !== rangeText.toUpperCase());
        dialog.hidden = true;
        paint();
        status.innerHTML = `Премахнато е валидирането за област ${esc(rangeText)}.`;
        grid.focus();
        return;
      }
      if (btn.classList.contains('sl2-dv-ok')) {
        syncForm();
        const parsed = parseArea(rangeText);
        if (!parsed) {
          status.innerHTML = 'Посочете валиден диапазон от клетки (напр. D2:D8).';
          return;
        }
        validationRules = validationRules.filter(r => r.range.toUpperCase() !== rangeText.toUpperCase());
        if (allow !== 'any' || inputMessage.trim() || errorMessage.trim()) {
          validationRules.push({
            range: rangeText,
            allow,
            operator,
            min: minVal.trim(),
            max: maxVal.trim(),
            source: sourceVal.trim(),
            ignoreBlank,
            inputTitle: inputTitle.trim(),
            inputMessage: inputMessage.trim(),
            errorStyle,
            errorTitle: errorTitle.trim(),
            errorMessage: errorMessage.trim(),
          });
        }
        dialog.hidden = true;
        paint();
        status.innerHTML = `Зададено е правило за валидност върху област ${esc(rangeText)}.`;
        grid.focus();
      }
    };
  }

  // ----- events -----

  root.addEventListener('click', e => {
    const t = e.target as Element;
    if (t.closest('.sl2-win-cancel')) { dialog.hidden = true; grid.focus(); return; }
    if (t.closest('.sl2-az')) { quickSort('asc'); return; }
    if (t.closest('.sl2-za')) { quickSort('desc'); return; }
    if (t.closest('.sl2-sort')) { sortDialog(); return; }
    if (t.closest('.sl2-filter-toggle')) {
      filterButtonsOn = !filterButtonsOn;
      if (!filterButtonsOn) { colFilters = {}; advancedFilterRows = null; }
      paint();
      return;
    }
    if (t.closest('.sl2-filter-clear')) {
      colFilters = {};
      advancedFilterRows = null;
      paint();
      status.innerHTML = 'Филтърът е изчистен и всички редове отново са видими.';
      return;
    }
    if (t.closest('.sl2-advanced')) { advancedFilterDialog(); return; }
    if (t.closest('.sl2-validation')) { dataValidationDialog(); return; }
    if (t.closest('.sl2-circle-invalid')) {
      showInvalidCircles = !showInvalidCircles;
      if (showInvalidCircles) everCircledInvalid = true;
      paint();
      if (showInvalidCircles) {
        const count = grid.querySelectorAll('.sl2-cell.is-invalid-circle').length;
        status.innerHTML = count > 0
          ? `<strong>Circle Invalid Data:</strong> Открити са <strong>${count}</strong> клетки с вече въведени невалидни стойности (оградени с червен овал).`
          : '<strong>Circle Invalid Data:</strong> Всички стойности в таблицата отговарят на зададените правила за валидност.';
      }
      return;
    }
    const fltBtn = t.closest<HTMLElement>('.sl2-flt-btn');
    if (fltBtn) {
      e.stopPropagation();
      columnFilterDialog(Number(fltBtn.dataset.fltCol));
      return;
    }
    const listBtn = t.closest<HTMLElement>('.sl2-list-btn');
    if (listBtn) {
      e.stopPropagation();
      const cellKey = listBtn.dataset.listCell || '';
      openListCell = openListCell === cellKey ? null : cellKey;
      paintGrid();
      return;
    }
    const listOpt = t.closest<HTMLElement>('.sl2-list-opt');
    if (listOpt) {
      e.stopPropagation();
      const pickedVal = listOpt.dataset.listPick || '';
      openListCell = null;
      if (canEdit(sel.col, sel.row)) {
        applyCellValue(sel.col, sel.row, pickedVal, 0, 0);
      }
      return;
    }
    if (t.closest('.sl2-show')) { showFormulas = !showFormulas; root.querySelector('.sl2-show')?.classList.toggle('on', showFormulas); paint(); return; }
    if (t.closest('.sl2-undo')) { const last = history.pop(); if (last) { sheet = last; paint(); } return; }
    if (t.closest('.sl2-reset')) {
      sheet = { ...initial };
      history = [];
      clip = null;
      colFilters = {};
      advancedFilterRows = null;
      validationRules = initialValidations.map(v => ({ ...v }));
      showInvalidCircles = false;
      everCircledInvalid = false;
      openListCell = null;
      stickyMet.clear();
      paint();
      return;
    }
    const hintBtn = t.closest<HTMLElement>('.sl2-hint');
    if (hintBtn && hintBox) {
      hintBox.hidden = !hintBox.hidden;
      hintBtn.setAttribute('aria-expanded', String(!hintBox.hidden));
      hintBtn.textContent = hintBox.hidden ? '💡 Покажи подсказка' : '💡 Скрий подсказка';
    }
  });

  // An address can go into the formula after =, an operator, a bracket or a separator
  const waitsForAddress = (caret: number) => input.value.startsWith('=') && /[=+\-*/^(:,;]$/.test(input.value.slice(0, caret));
  const caretPos = () => editor.selectionStart ?? editor.value.length;

  function setText(text: string, caret: number) {
    input.value = cellInput.value = text;
    editor.setSelectionRange(caret, caret);
    paintColored();
    paintGrid();
  }

  function point(from: string, to: string) {
    const live = pointRef && caretPos() === pointRef.end;
    const start = live ? pointRef!.start : caretPos();
    const end = live ? pointRef!.end : start;
    const text = from === to ? from : `${from}:${to}`;
    pointRef = { start, end: start + text.length, from, to };
    setText(input.value.slice(0, start) + text + input.value.slice(end), pointRef.end);
  }

  grid.addEventListener('mousedown', e => {
    const t = e.target as HTMLElement;
    if (t.closest('.sl2-flt-btn') || t.closest('.sl2-list-btn') || t.closest('.sl2-list-opt')) return;
    const cell = t.closest<HTMLElement>('.sl2-cell');
    const colHead = t.closest<HTMLElement>('.sl2-col');
    const rowHead = t.closest<HTMLElement>('.sl2-row');
    if (e.button !== 0) return;
    openListCell = null;
    if (t.closest('.sl2-fill')) {
      e.preventDefault();
      grid.focus();
      if (e.detail === 2) { fillToEnd(); return; }
      filling = { from: selArea(), to: null };
      window.addEventListener('mouseup', () => {
        const drag = filling;
        filling = null;
        if (drag?.to) fill(drag.from, drag.to);
      }, { once: true });
      return;
    }
    if (editing && cell) {
      const ref = addr(Number(cell.dataset.c), Number(cell.dataset.r));
      const live = pointRef && caretPos() === pointRef.end;
      if (live || waitsForAddress(caretPos())) {
        e.preventDefault();
        point(e.shiftKey && live ? pointRef!.from : ref, ref);
        return;
      }
    }
    if (editing) commit(0, 0);
    if (cell) {
      const same = Number(cell.dataset.c) === sel.col && Number(cell.dataset.r) === sel.row;
      sel = { col: Number(cell.dataset.c), row: Number(cell.dataset.r) };
      if (!e.shiftKey) anchor = { ...sel };
      if (e.detail === 2 && same) { e.preventDefault(); startEdit(null); return; }
    } else if (colHead) {
      const c = Number(colHead.dataset.col);
      anchor = { col: c, row: 0 }; sel = { col: c, row: rows - 1 };
    } else if (rowHead) {
      const r = Number(rowHead.dataset.row);
      anchor = { col: 0, row: r }; sel = { col: cols - 1, row: r };
    } else return;
    e.preventDefault();
    grid.focus();
    paint();
  });

  grid.addEventListener('mouseover', e => {
    if (!(e.buttons & 1)) return;
    const cell = (e.target as HTMLElement).closest<HTMLElement>('.sl2-cell');
    if (!cell) return;
    const c = Number(cell.dataset.c), r = Number(cell.dataset.r);
    if (filling) { filling.to = fillTarget(filling.from, c, r); paintGrid(); return; }
    if (editing) { if (pointRef) point(pointRef.from, addr(c, r)); return; }
    sel = { col: c, row: r };
    paint();
  });

  function startEdit(first: string | null) {
    if (!canEdit(sel.col, sel.row)) return;
    openListCell = null;
    editing = true;
    typed = first != null;
    editor = cellInput;
    pointRef = null;
    anchor = { ...sel };
    input.value = cellInput.value = first == null ? raw(sel.col, sel.row) : first;
    paintGrid();
    cellInput.focus();
    cellInput.setSelectionRange(cellInput.value.length, cellInput.value.length);
    paintColored();
  }

  grid.addEventListener('keydown', e => {
    const ctrl = e.ctrlKey || e.metaKey;
    const k = e.key;
    if (ctrl && (k === 'c' || k === 'C')) { e.preventDefault(); copy(); return; }
    if (ctrl && (k === 'v' || k === 'V')) { e.preventDefault(); paste(); return; }
    if (ctrl && (k === 'z' || k === 'Z')) { e.preventDefault(); root.querySelector<HTMLElement>('.sl2-undo')!.click(); return; }
    if (ctrl && k === '`') { e.preventDefault(); root.querySelector<HTMLElement>('.sl2-show')?.click(); return; }
    const moves: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1], Enter: [1, 0], Tab: [0, 1] };
    if (moves[k]) { e.preventDefault(); move(moves[k][0] * (k === 'Tab' && e.shiftKey ? -1 : 1), moves[k][1] * (k === 'Tab' && e.shiftKey ? -1 : 1), e.shiftKey && k.startsWith('Arrow')); return; }
    if (k === 'F2') { e.preventDefault(); startEdit(null); return; }
    if (k === 'Delete' || k === 'Backspace') {
      e.preventDefault();
      const area = selArea();
      remember();
      eachCell(area, (c, r) => { if (!inAreas(locked, c, r)) delete sheet[addr(c, r)]; });
      paint();
      return;
    }
    if (k === 'Escape') { clip = null; openListCell = null; status.innerHTML = explain(); paintGrid(); return; }
    if (k.length === 1 && !ctrl && !e.altKey) { e.preventDefault(); startEdit(k); }
  });

  for (const field of [input, cellInput]) {
    field.addEventListener('focus', () => {
      if (editing) { if (editor !== field) { editor = field; typed = false; } return; }
      if (field !== input || !canEdit(sel.col, sel.row)) return;
      editing = true;
      typed = false;
      editor = input;
      pointRef = null;
      anchor = { ...sel };
      cellInput.value = input.value;
      paintGrid();
    });
    field.addEventListener('input', () => {
      editing = true;
      editor = field;
      pointRef = null;
      input.value = cellInput.value = field.value;
      paintColored();
      paintGrid();
    });
    field.addEventListener('keydown', e => {
      const arrows: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      if (e.key === 'Enter') { e.preventDefault(); commit(e.shiftKey ? -1 : 1, 0); grid.focus(); }
      else if (e.key === 'Tab') { e.preventDefault(); commit(0, e.shiftKey ? -1 : 1); grid.focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); editing = false; paint(); grid.focus(); }
      else if (e.key === 'F2') { e.preventDefault(); typed = !typed; }
      else if (e.key === 'F4') {
        e.preventDefault();
        const next = cycleRef(editor.value, caretPos());
        if (next) { pointRef = null; setText(next.text, next.caret); }
      } else if (typed && arrows[e.key]) {
        e.preventDefault();
        const [dRow, dCol] = arrows[e.key];
        const live = pointRef && caretPos() === pointRef.end;
        if (!live && !waitsForAddress(caretPos())) { commit(dRow, dCol); grid.focus(); return; }
        const now = live ? parseAddr(pointRef!.to)! : sel;
        const ref = addr(Math.max(0, Math.min(cols - 1, now.col + dCol)), Math.max(0, Math.min(rows - 1, now.row + dRow)));
        point(e.shiftKey && live ? pointRef!.from : ref, ref);
      }
    });
    field.addEventListener('blur', e => { if (editing && e.relatedTarget !== input && e.relatedTarget !== cellInput) commit(0, 0); });
  }

  paint();
}
