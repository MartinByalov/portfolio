// A tiny relational engine for the schema lab. It answers the way MySQL 8.4 does in strict mode:
// the same error numbers and the same texts for types, NOT NULL, UNIQUE, CHECK and foreign keys.

export type Row = Record<string, string | number | null>;

export interface ColumnDef {
  name: string;
  type: string;            // INT, BIGINT, TINYINT, BOOLEAN, CHAR(10), VARCHAR(100), DATE, ENUM('a','b')
  notNull: boolean;
  unique: boolean;
  min?: number | null;     // CHECK (column >= min)
  max?: number | null;     // CHECK (column <= max)
}

export type InsertResult =
  | { ok: true; stored: Record<string, string | null>; altered: string[] }
  | { ok: false; code: number; text: string };

export interface ForeignKey {
  table: string;           // the child table that holds the column
  column: string;
  refTable: string;        // the parent table
  refColumn: string;
  onDelete: 'RESTRICT' | 'CASCADE';
}

export type Database = Record<string, Row[]>;

export interface DeleteResult {
  error: string | null;
  deleted: Record<string, number>;
}

// ----- the text of the messages -----

const SQLSTATE: Record<number, string> = {
  1048: '23000', 1062: '23000', 3819: 'HY000', 1265: '01000', 1406: '22001',
  1264: '22003', 1366: 'HY000', 1292: '22007', 1451: '23000', 1452: '23000'
};

function failure(code: number, text: string): InsertResult {
  return { ok: false, code, text: `ERROR ${code} (${SQLSTATE[code]}): ${text}` };
}

// ----- types -----

const INTEGER_RANGES: Record<string, [bigint, bigint]> = {
  TINYINT: [-128n, 127n],
  BOOLEAN: [-128n, 127n],
  INT: [-2147483648n, 2147483647n],
  BIGINT: [-9223372036854775808n, 9223372036854775807n]
};

function enumValues(type: string): string[] {
  const inside = type.slice(type.indexOf('(') + 1, type.lastIndexOf(')'));
  const values: string[] = [];
  const pattern = /'([^']*)'/g;
  let match = pattern.exec(inside);
  while (match) {
    values.push(match[1]);
    match = pattern.exec(inside);
  }
  return values;
}

function lengthOf(type: string): number {
  return Number(type.slice(type.indexOf('(') + 1, type.indexOf(')')));
}

function isRealDate(text: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1) return false;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return day <= daysInMonth;
}

export function isNumberType(type: string): boolean {
  return type in INTEGER_RANGES;
}

// ----- one INSERT -----

export function checkInsert(table: string, columns: ColumnDef[], rows: Row[], values: Record<string, string | null>): InsertResult {
  const stored: Record<string, string | null> = {};
  const altered: string[] = [];

  // Each column is converted in the order of the table. The first problem stops the statement.
  for (const column of columns) {
    const given = column.name in values ? values[column.name] : null;
    if (given === null || given === undefined) {
      if (column.notNull) return failure(1048, `Column '${column.name}' cannot be null`);
      stored[column.name] = null;
      continue;
    }
    const text = String(given);
    const type = column.type;

    if (isNumberType(type)) {
      if (!/^-?\d+$/.test(text.trim())) {
        return failure(1366, `Incorrect integer value: '${text}' for column '${column.name}' at row 1`);
      }
      const number = BigInt(text.trim());
      const [low, high] = INTEGER_RANGES[type];
      if (number < low || number > high) {
        return failure(1264, `Out of range value for column '${column.name}' at row 1`);
      }
      const kept = number.toString();
      if (kept !== text.trim()) altered.push(column.name);
      stored[column.name] = kept;
    } else if (type.startsWith('CHAR(') || type.startsWith('VARCHAR(')) {
      if ([...text].length > lengthOf(type)) {
        return failure(1406, `Data too long for column '${column.name}' at row 1`);
      }
      stored[column.name] = text;
    } else if (type === 'DATE') {
      if (!isRealDate(text)) {
        return failure(1292, `Incorrect date value: '${text}' for column '${column.name}' at row 1`);
      }
      stored[column.name] = text;
    } else if (type.startsWith('ENUM(')) {
      if (!enumValues(type).includes(text)) {
        return failure(1265, `Data truncated for column '${column.name}' at row 1`);
      }
      stored[column.name] = text;
    } else {
      stored[column.name] = text;
    }
  }

  // CHECK constraints are tested after the whole row is built. They are numbered in the order of the columns.
  let checkNumber = 0;
  for (const column of columns) {
    const hasMin = column.min !== null && column.min !== undefined;
    const hasMax = column.max !== null && column.max !== undefined;
    if (!hasMin && !hasMax) continue;
    checkNumber++;
    const kept = stored[column.name];
    if (kept === null) continue;
    const number = Number(kept);
    const tooLow = hasMin && number < (column.min as number);
    const tooHigh = hasMax && number > (column.max as number);
    if (tooLow || tooHigh) {
      return failure(3819, `Check constraint '${table}_chk_${checkNumber}' is violated.`);
    }
  }

  // UNIQUE is tested last, when the row reaches the index
  for (const column of columns) {
    if (!column.unique) continue;
    const kept = stored[column.name];
    if (kept === null) continue;
    const taken = rows.some(row => row[column.name] !== null && String(row[column.name]) === kept);
    if (taken) return failure(1062, `Duplicate entry '${kept}' for key '${table}.${column.name}'`);
  }

  return { ok: true, stored, altered };
}

// ----- one DELETE with foreign keys -----

export function describeForeignKey(fk: ForeignKey, position: number): string {
  return `\`school_db\`.\`${fk.table}\`, CONSTRAINT \`${fk.table}_ibfk_${position}\` FOREIGN KEY (\`${fk.column}\`) REFERENCES \`${fk.refTable}\` (\`${fk.refColumn}\`)`;
}

// foreignKeys is in the order they were created. The same order gives the number in the constraint name.
export function deleteRows(database: Database, table: string, column: string, value: string | number, foreignKeys: ForeignKey[]): DeleteResult {
  const copy: Database = {};
  for (const name of Object.keys(database)) copy[name] = database[name].map(row => ({ ...row }));
  const deleted: Record<string, number> = {};

  function position(fk: ForeignKey): number {
    return foreignKeys.filter(other => other.table === fk.table).indexOf(fk) + 1;
  }

  function constraintName(fk: ForeignKey): string {
    return `${fk.table}_ibfk_${position(fk)}`;
  }

  // Returns an error text, or null when the delete went through
  function remove(targetTable: string, targetColumn: string, targetValue: string | number): string | null {
    const rows = copy[targetTable] || [];
    const gone = rows.filter(row => String(row[targetColumn]) === String(targetValue));
    if (gone.length === 0) return null;

    // InnoDB looks at the keys that point to the table in the alphabetical order of their names
    const children = foreignKeys
      .filter(fk => fk.refTable === targetTable)
      .sort((a, b) => constraintName(a).localeCompare(constraintName(b), 'en'));
    for (const fk of children) {
      for (const row of gone) {
        const key = row[fk.refColumn];
        const kids = (copy[fk.table] || []).filter(kid => kid[fk.column] !== null && String(kid[fk.column]) === String(key));
        if (kids.length === 0) continue;
        if (fk.onDelete === 'RESTRICT') {
          return `ERROR 1451 (${SQLSTATE[1451]}): Cannot delete or update a parent row: a foreign key constraint fails (${describeForeignKey(fk, position(fk))})`;
        }
        const problem = remove(fk.table, fk.column, key as string | number);
        if (problem) return problem;
      }
    }
    copy[targetTable] = (copy[targetTable] || []).filter(row => String(row[targetColumn]) !== String(targetValue));
    deleted[targetTable] = (deleted[targetTable] || 0) + gone.length;
    return null;
  }

  const error = remove(table, column, value);
  if (error) return { error, deleted: {} };
  for (const name of Object.keys(copy)) database[name] = copy[name];
  return { error: null, deleted };
}

// Rows whose reference points at nothing. They exist when a link was never declared.
export function countOrphans(database: Database, links: { table: string; column: string; refTable: string; refColumn: string }[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const link of links) {
    const parents = new Set((database[link.refTable] || []).map(row => String(row[link.refColumn])));
    const lost = (database[link.table] || []).filter(row => row[link.column] !== null && !parents.has(String(row[link.column]))).length;
    if (lost > 0) result[link.table] = (result[link.table] || 0) + lost;
  }
  return result;
}
