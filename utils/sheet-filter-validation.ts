export type FilterOp =
  | ''
  | 'eq'
  | 'neq'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'begins'
  | 'not_begins'
  | 'ends'
  | 'not_ends'
  | 'contains'
  | 'not_contains';

export interface CustomColumnFilter {
  kind: 'custom';
  op1: FilterOp;
  val1: string;
  logic: 'and' | 'or';
  op2?: FilterOp;
  val2?: string;
}

export interface ValuesColumnFilter {
  kind: 'values';
  allowed: string[];
}

export type ColumnFilter = CustomColumnFilter | ValuesColumnFilter;

export type ValidationAllow = 'any' | 'whole' | 'decimal' | 'list' | 'textLength';
export type ValidationDataOp =
  | 'between'
  | 'notBetween'
  | 'equal'
  | 'notEqual'
  | 'greaterThan'
  | 'lessThan'
  | 'greaterOrEqual'
  | 'lessOrEqual';
export type ValidationErrorStyle = 'stop' | 'warning' | 'information';

export interface ValidationRule {
  range: string;
  allow: ValidationAllow;
  operator?: ValidationDataOp;
  min?: string;
  max?: string;
  source?: string;
  ignoreBlank?: boolean;
  inputTitle?: string;
  inputMessage?: string;
  errorStyle?: ValidationErrorStyle;
  errorTitle?: string;
  errorMessage?: string;
}

export function toNumber(val: unknown): number | null {
  if (typeof val === 'number') return Number.isFinite(val) ? val : null;
  if (typeof val !== 'string') return null;
  const trimmed = val.trim().replace(/\s+/g, '').replace(',', '.');
  if (!trimmed || !/^-?\d+(?:\.\d+)?$/.test(trimmed)) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

function wildcardToRegExp(pattern: string, anchorStart: boolean, anchorEnd: boolean): RegExp {
  let out = anchorStart ? '^' : '';
  for (const ch of pattern) {
    if (ch === '*') out += '.*';
    else if (ch === '?') out += '.';
    else out += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  if (anchorEnd) out += '$';
  return new RegExp(out, 'i');
}

export function matchFilterCondition(cellValue: string | number | null, op: FilterOp, rawTarget: string): boolean {
  if (!op) return true;
  const target = rawTarget.trim();
  const cellText = cellValue == null ? '' : String(cellValue).trim();
  const cellNum = toNumber(cellValue);
  const targetNum = toNumber(target);
  const bothNumeric = cellNum !== null && targetNum !== null;

  switch (op) {
    case 'eq':
      if (bothNumeric) return Math.abs(cellNum - targetNum) < 1e-9;
      if (target.includes('*') || target.includes('?')) {
        return wildcardToRegExp(target, true, true).test(cellText);
      }
      return cellText.localeCompare(target, 'bg', { sensitivity: 'accent' }) === 0 ||
        cellText.toLowerCase() === target.toLowerCase();
    case 'neq':
      return !matchFilterCondition(cellValue, 'eq', rawTarget);
    case 'gt':
      return bothNumeric ? cellNum > targetNum : cellText.localeCompare(target, 'bg') > 0;
    case 'gte':
      return bothNumeric ? cellNum >= targetNum : cellText.localeCompare(target, 'bg') >= 0;
    case 'lt':
      return bothNumeric ? cellNum < targetNum : cellText.localeCompare(target, 'bg') < 0;
    case 'lte':
      return bothNumeric ? cellNum <= targetNum : cellText.localeCompare(target, 'bg') <= 0;
    case 'begins':
      return wildcardToRegExp(target, true, false).test(cellText);
    case 'not_begins':
      return !wildcardToRegExp(target, true, false).test(cellText);
    case 'ends':
      return wildcardToRegExp(target, false, true).test(cellText);
    case 'not_ends':
      return !wildcardToRegExp(target, false, true).test(cellText);
    case 'contains':
      return wildcardToRegExp(target, false, false).test(cellText);
    case 'not_contains':
      return !wildcardToRegExp(target, false, false).test(cellText);
    default:
      return true;
  }
}

export function matchColumnFilter(cellValue: string | number | null, filter: ColumnFilter): boolean {
  if (filter.kind === 'values') {
    const norm = cellValue == null ? '' : String(cellValue).trim();
    return filter.allowed.includes(norm);
  }
  const first = matchFilterCondition(cellValue, filter.op1, filter.val1);
  if (!filter.op2 || filter.val2 == null || filter.val2.trim() === '') {
    return first;
  }
  const second = matchFilterCondition(cellValue, filter.op2, filter.val2);
  return filter.logic === 'or' ? first || second : first && second;
}

export function parseCriteriaExpression(expr: string): { op: FilterOp; val: string } | null {
  const trimmed = expr.trim();
  if (!trimmed) return null;
  const m = /^(>=|<=|<>|>|<|=)\s*(.*)$/.exec(trimmed);
  if (m) {
    const sym = m[1];
    const rest = m[2].trim();
    const op: FilterOp =
      sym === '>=' ? 'gte' :
      sym === '<=' ? 'lte' :
      sym === '<>' ? 'neq' :
      sym === '>' ? 'gt' :
      sym === '<' ? 'lt' : 'eq';
    return { op, val: rest };
  }
  return { op: 'eq', val: trimmed };
}

export function matchAdvancedCriteriaRow(
  rowValuesByHeader: Record<string, string | number | null>,
  criteriaHeaders: string[],
  criteriaRowCells: string[]
): boolean {
  let hasAnyCriterion = false;
  for (let i = 0; i < criteriaHeaders.length; i++) {
    const header = criteriaHeaders[i]?.trim();
    const rawCrit = criteriaRowCells[i]?.trim() || '';
    if (!header || !rawCrit) continue;
    const parsed = parseCriteriaExpression(rawCrit);
    if (!parsed) continue;
    hasAnyCriterion = true;
    const matchedKey = Object.keys(rowValuesByHeader).find(
      k => k.trim().toLowerCase() === header.toLowerCase()
    );
    if (!matchedKey) return false;
    const cellVal = rowValuesByHeader[matchedKey] ?? null;
    if (!matchFilterCondition(cellVal, parsed.op, parsed.val)) {
      return false;
    }
  }
  return hasAnyCriterion;
}

export function parseListSource(source: string | undefined): string[] {
  if (!source) return [];
  const sep = source.includes(';') ? ';' : ',';
  return source
    .split(sep)
    .map(item => item.trim())
    .filter(Boolean);
}

function compareNumericConstraint(val: number, op: ValidationDataOp, minVal: number, maxVal: number | null): boolean {
  switch (op) {
    case 'between':
      return maxVal !== null && val >= Math.min(minVal, maxVal) && val <= Math.max(minVal, maxVal);
    case 'notBetween':
      return maxVal !== null && (val < Math.min(minVal, maxVal) || val > Math.max(minVal, maxVal));
    case 'equal':
      return Math.abs(val - minVal) < 1e-9;
    case 'notEqual':
      return Math.abs(val - minVal) >= 1e-9;
    case 'greaterThan':
      return val > minVal;
    case 'lessThan':
      return val < minVal;
    case 'greaterOrEqual':
      return val >= minVal;
    case 'lessOrEqual':
      return val <= minVal;
    default:
      return true;
  }
}

export function validateCellValue(rawText: string, rule: ValidationRule | undefined): boolean {
  if (!rule || rule.allow === 'any') return true;
  const trimmed = rawText.trim();
  if (trimmed === '') {
    return rule.ignoreBlank !== false;
  }

  if (rule.allow === 'list') {
    const items = parseListSource(rule.source);
    return items.some(item => item.toLowerCase() === trimmed.toLowerCase());
  }

  const op: ValidationDataOp = rule.operator || 'between';
  const minNum = toNumber(rule.min ?? '');
  const maxNum = toNumber(rule.max ?? '');

  if (rule.allow === 'textLength') {
    if (minNum === null) return true;
    return compareNumericConstraint(trimmed.length, op, minNum, maxNum);
  }

  const num = toNumber(trimmed);
  if (num === null) return false;
  if (rule.allow === 'whole' && !Number.isInteger(num)) return false;
  if (minNum === null) return true;
  return compareNumericConstraint(num, op, minNum, maxNum);
}
