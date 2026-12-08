// Small relational constraint & foreign-key engine used by components/schema-lab.ts.

export interface ColumnDef {
  name: string;
  type: string;
  notNull?: boolean;
  unique?: boolean;
  min?: number | null;
  max?: number | null;
}

export type Row = Record<string, any>;

export interface ForeignKey {
  table: string;
  column: string;
  refTable: string;
  refColumn: string;
  onDelete: 'RESTRICT' | 'CASCADE';
}

export type Database = Record<string, Row[]>;

export type InsertResult =
  | { ok: true; stored: Row; altered: string[] }
  | { ok: false; text: string };

export interface DeleteResult {
  error?: string;
  deleted: Record<string, number>;
}

const NUMBER_TYPE_RE = /^(?:INT|INTEGER|TINYINT|SMALLINT|MEDIUMINT|BIGINT|DECIMAL|NUMERIC|FLOAT|DOUBLE|REAL)\b/i;
const INTEGER_TYPE_RE = /^(?:INT|INTEGER|TINYINT|SMALLINT|MEDIUMINT|BIGINT)\b/i;

export function isNumberType(type: string): boolean {
  return NUMBER_TYPE_RE.test(String(type || '').trim());
}

function parseEnumValues(type: string): string[] | null {
  const match = String(type || '').trim().match(/^ENUM\s*\((.+)\)$/i);
  if (!match) return null;
  return match[1]
    .split(',')
    .map((part) => part.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
}

function parseCharLimit(type: string): number | null {
  const match = String(type || '').trim().match(/^(?:VAR)?CHAR\s*\(\s*(\d+)\s*\)/i);
  return match ? Number(match[1]) : null;
}

function parseDecimalScale(type: string): { precision: number; scale: number } | null {
  const match = String(type || '').trim().match(/^(?:DECIMAL|NUMERIC)\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/i);
  return match ? { precision: Number(match[1]), scale: Number(match[2]) } : null;
}

export function checkInsert(
  tableName: string,
  columns: ColumnDef[],
  existingRows: Row[],
  values: Row
): InsertResult {
  const stored: Row = {};
  const altered: string[] = [];

  for (const col of columns) {
    const raw = values ? values[col.name] : undefined;
    const isEmpty = raw === undefined || raw === null || (typeof raw === 'string' && raw.trim() === '');

    if (isEmpty) {
      if (col.notNull) {
        return { ok: false, text: `Column '${col.name}' in '${tableName}' cannot be NULL` };
      }
      stored[col.name] = null;
      continue;
    }

    const typeStr = String(col.type || '').trim();
    const enumAllowed = parseEnumValues(typeStr);

    if (enumAllowed) {
      const strVal = String(raw);
      if (!enumAllowed.includes(strVal)) {
        return {
          ok: false,
          text: `Data truncated for column '${col.name}' (${strVal} not in ENUM)`,
        };
      }
      stored[col.name] = strVal;
    } else if (isNumberType(typeStr)) {
      const num = typeof raw === 'number' ? raw : Number(String(raw).trim().replace(',', '.'));
      if (!Number.isFinite(num)) {
        return {
          ok: false,
          text: `Incorrect numeric value '${raw}' for column '${col.name}'`,
        };
      }
      let finalNum = num;
      if (INTEGER_TYPE_RE.test(typeStr)) {
        finalNum = Math.round(num);
        if (finalNum !== num || (typeof raw === 'string' && /^0\d+$/.test(raw.trim()))) {
          altered.push(col.name);
        }
      } else {
        const dec = parseDecimalScale(typeStr);
        if (dec) {
          const factor = 10 ** dec.scale;
          finalNum = Math.round(num * factor) / factor;
          if (Math.abs(finalNum - num) > 1e-9) altered.push(col.name);
        }
      }
      if (col.min !== null && col.min !== undefined && finalNum < col.min) {
        return {
          ok: false,
          text: `CHECK constraint failed: ${col.name} >= ${col.min} (got ${finalNum})`,
        };
      }
      if (col.max !== null && col.max !== undefined && finalNum > col.max) {
        return {
          ok: false,
          text: `CHECK constraint failed: ${col.name} <= ${col.max} (got ${finalNum})`,
        };
      }
      stored[col.name] = finalNum;
    } else if (/^DATE$/i.test(typeStr)) {
      const strVal = String(raw).trim();
      const dateMatch = strVal.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!dateMatch) {
        return { ok: false, text: `Incorrect DATE value '${strVal}' for column '${col.name}'` };
      }
      const year = Number(dateMatch[1]);
      const month = Number(dateMatch[2]);
      const day = Number(dateMatch[3]);
      const d = new Date(Date.UTC(year, month - 1, day));
      if (d.getUTCFullYear() !== year || d.getUTCMonth() + 1 !== month || d.getUTCDate() !== day) {
        return { ok: false, text: `Invalid calendar DATE '${strVal}' for column '${col.name}'` };
      }
      stored[col.name] = strVal;
    } else {
      let strVal = String(raw);
      const limit = parseCharLimit(typeStr);
      if (limit !== null && strVal.length > limit) {
        strVal = strVal.slice(0, limit);
        altered.push(col.name);
      }
      stored[col.name] = strVal;
    }

    if (col.unique && stored[col.name] !== null) {
      const duplicate = existingRows.some((row) => String(row[col.name]) === String(stored[col.name]));
      if (duplicate) {
        return {
          ok: false,
          text: `Duplicate entry '${stored[col.name]}' for UNIQUE column '${tableName}.${col.name}'`,
        };
      }
    }
  }

  return { ok: true, stored, altered };
}

export function deleteRows(
  db: Database,
  table: string,
  column: string,
  value: any,
  fks: ForeignKey[]
): DeleteResult {
  // Plan deletions on index sets first so RESTRICT aborts atomically without partial mutation.
  const toDelete = new Map<string, Set<number>>();
  const queue: Array<{ table: string; rowIndex: number }> = [];

  const markRow = (tbl: string, idx: number) => {
    let set = toDelete.get(tbl);
    if (!set) {
      set = new Set<number>();
      toDelete.set(tbl, set);
    }
    if (!set.has(idx)) {
      set.add(idx);
      queue.push({ table: tbl, rowIndex: idx });
    }
  };

  const startRows = db[table] || [];
  startRows.forEach((row, idx) => {
    if (String(row[column]) === String(value)) {
      markRow(table, idx);
    }
  });

  while (queue.length > 0) {
    const current = queue.shift()!;
    const currentRow = (db[current.table] || [])[current.rowIndex];
    if (!currentRow) continue;

    const incoming = fks.filter((fk) => fk.refTable === current.table);
    for (const fk of incoming) {
      const parentVal = currentRow[fk.refColumn];
      if (parentVal === null || parentVal === undefined) continue;
      const childRows = db[fk.table] || [];
      const childDeleted = toDelete.get(fk.table);

      for (let i = 0; i < childRows.length; i += 1) {
        if (childDeleted?.has(i)) continue;
        if (String(childRows[i][fk.column]) === String(parentVal)) {
          if (fk.onDelete === 'RESTRICT') {
            return {
              error: `Cannot delete from '${current.table}': referenced by '${fk.table}.${fk.column}' (RESTRICT)`,
              deleted: {},
            };
          }
          markRow(fk.table, i);
        }
      }
    }
  }

  const deleted: Record<string, number> = {};
  for (const [tbl, indices] of toDelete.entries()) {
    if (indices.size === 0) continue;
    db[tbl] = (db[tbl] || []).filter((_row, idx) => !indices.has(idx));
    deleted[tbl] = indices.size;
  }

  return { deleted };
}

export function countOrphans(
  db: Database,
  implied: Array<{ table: string; column: string; refTable: string; refColumn: string }>
): Record<string, number> {
  const orphans: Record<string, number> = {};

  for (const rel of implied) {
    const childRows = db[rel.table] || [];
    const parentRows = db[rel.refTable] || [];
    const parentKeys = new Set(
      parentRows
        .map((r) => r[rel.refColumn])
        .filter((v) => v !== null && v !== undefined)
        .map((v) => String(v))
    );

    let count = 0;
    for (const row of childRows) {
      const val = row[rel.column];
      if (val !== null && val !== undefined && !parentKeys.has(String(val))) {
        count += 1;
      }
    }
    if (count > 0) {
      orphans[rel.table] = (orphans[rel.table] || 0) + count;
    }
  }

  return orphans;
}

export interface NormalizationColumn {
  name: string;
  owner: string;
  reason?: string;
}

export interface NormalizationOwner {
  id: string;
  name: string;
  table: string;
  key: string;
  refs?: string[];
}

export interface FlatEventSpec {
  kind: 'update' | 'insert' | 'delete';
  where?: Record<string, string>;
  watch?: string[];
}

export interface FlatEventAnalysis {
  hitCount: number;
  lostValues: string[];
}

export interface NormalizedTable {
  name: string;
  columns: string[];
  rows: string[][];
}

function rowMatchesWhere(row: Row, where?: Record<string, string>): boolean {
  if (!where) return false;
  return Object.keys(where).every((k) => String(row[k]) === String(where[k]));
}

export function analyzeFlatEvent(flat: Row[], ev: FlatEventSpec): FlatEventAnalysis {
  if (ev.kind === 'update') {
    const hitCount = flat.filter((r) => rowMatchesWhere(r, ev.where)).length;
    return { hitCount, lostValues: [] };
  }
  if (ev.kind === 'insert') {
    return { hitCount: 0, lostValues: [] };
  }
  const hitCount = flat.filter((r) => rowMatchesWhere(r, ev.where)).length;
  const after = flat.filter((r) => !rowMatchesWhere(r, ev.where));
  const lostValues: string[] = [];
  for (const col of ev.watch || []) {
    const was = new Set(flat.map((r) => String(r[col])));
    const now = new Set(after.map((r) => String(r[col])));
    was.forEach((v) => {
      if (!now.has(v)) lostValues.push(v);
    });
  }
  return { hitCount, lostValues };
}

export function buildNormalizedTables(
  flat: Row[],
  columns: NormalizationColumn[],
  owners: NormalizationOwner[],
  assign: Record<string, string>
): { tables: NormalizedTable[]; countOccurrences: (column: string, value: string) => number } {
  const tables: NormalizedTable[] = [];

  for (const owner of owners) {
    const own = columns.filter((c) => assign[c.name] === owner.id).map((c) => c.name);
    if (own.length === 0) continue;

    const refs = (owner.refs || [])
      .map((refId) => owners.find((x) => x.id === refId)?.key)
      .filter((k): k is string => Boolean(k));

    const used = [...own, ...refs];
    const rows: string[][] = [];
    const known = new Set<string>();

    for (const r of flat) {
      const tuple = used.map((c) => String(r[c]));
      const id = tuple.join('|');
      if (!known.has(id)) {
        known.add(id);
        rows.push(tuple);
      }
    }

    tables.push({
      name: owner.table,
      columns: used.map((c, i) => (i >= own.length ? `${c} (връзка)` : c)),
      rows,
    });
  }

  const countOccurrences = (column: string, value: string): number => {
    let n = 0;
    for (const t of tables) {
      const idx = t.columns.indexOf(column);
      if (idx >= 0) {
        n += t.rows.filter((row) => row[idx] === value).length;
      }
    }
    return n;
  };

  return { tables, countOccurrences };
}

