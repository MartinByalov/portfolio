import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkInsert,
  deleteRows,
  countOrphans,
  analyzeFlatEvent,
  buildNormalizedTables,
} from '../dist/utils/schema-engine.js';

test('checkInsert flags leading-zero loss on INT for EGN and preserves it on CHAR(10)', () => {
  const intCol = [{ name: 'egn', type: 'INT', notNull: true, unique: true }];
  const resInt = checkInsert('students', intCol, [], { egn: '0751126285' });
  assert.equal(resInt.ok, true);
  if (resInt.ok) {
    assert.equal(resInt.stored.egn, 751126285);
    assert.deepEqual(resInt.altered, ['egn']);
  }

  const charCol = [{ name: 'egn', type: 'CHAR(10)', notNull: true, unique: true }];
  const resChar = checkInsert('students', charCol, [], { egn: '0751126285' });
  assert.equal(resChar.ok, true);
  if (resChar.ok) {
    assert.equal(resChar.stored.egn, '0751126285');
    assert.deepEqual(resChar.altered, []);
  }
});

test('checkInsert flags decimal rounding on INT for euro prices and preserves DECIMAL(10, 2)', () => {
  const intPrice = [{ name: 'unit_price', type: 'INT', notNull: true, min: 0.01 }];
  const resInt = checkInsert('products', intPrice, [], { unit_price: 65.5 });
  assert.equal(resInt.ok, true);
  if (resInt.ok) {
    assert.equal(resInt.stored.unit_price, 66);
    assert.deepEqual(resInt.altered, ['unit_price']);
  }

  const decPrice = [{ name: 'unit_price', type: 'DECIMAL(10, 2)', notNull: true, min: 0.01 }];
  const resDec = checkInsert('products', decPrice, [], { unit_price: 65.5 });
  assert.equal(resDec.ok, true);
  if (resDec.ok) {
    assert.equal(resDec.stored.unit_price, 65.5);
    assert.deepEqual(resDec.altered, []);
  }
});

test('checkInsert enforces ENUM, DATE, NOT NULL, UNIQUE, and CHECK bounds', () => {
  const cols = [
    { name: 'grade_date', type: 'DATE', notNull: true },
    { name: 'grade_type', type: "ENUM('изпитване', 'тест', 'домашно', 'контролно', 'класна работа')", notNull: true },
    { name: 'grade_value', type: 'TINYINT', notNull: true, min: 2, max: 6 }
  ];

  const badDate = checkInsert('grades', cols, [], {
    grade_date: '2026-02-30',
    grade_type: 'тест',
    grade_value: 6
  });
  assert.equal(badDate.ok, false);

  const badEnum = checkInsert('grades', cols, [], {
    grade_date: '2026-10-15',
    grade_type: 'проект',
    grade_value: 6
  });
  assert.equal(badEnum.ok, false);

  const badRange = checkInsert('grades', cols, [], {
    grade_date: '2026-10-15',
    grade_type: 'тест',
    grade_value: 7
  });
  assert.equal(badRange.ok, false);

  const valid = checkInsert('grades', cols, [], {
    grade_date: '2026-10-15',
    grade_type: 'тест',
    grade_value: 6
  });
  assert.equal(valid.ok, true);
});

test('deleteRows enforces ON DELETE RESTRICT atomically and ON DELETE CASCADE cleans up dependents', () => {
  const makeDb = () => ({
    classes: [{ class_id: 1, class_name: '12А' }],
    students: [
      { student_id: 101, full_name: 'Александър Илиев', class_id: 1 },
      { student_id: 102, full_name: 'Борис Георгиев', class_id: 1 }
    ],
    grades: [
      { grade_id: 501, student_id: 101, grade_value: 6 },
      { grade_id: 502, student_id: 101, grade_value: 5 },
      { grade_id: 503, student_id: 102, grade_value: 6 }
    ]
  });

  const fks = [
    { table: 'students', column: 'class_id', refTable: 'classes', refColumn: 'class_id', onDelete: 'RESTRICT' as const },
    { table: 'grades', column: 'student_id', refTable: 'students', refColumn: 'student_id', onDelete: 'CASCADE' as const }
  ];

  const dbRestrict = makeDb();
  const resRestrict = deleteRows(dbRestrict, 'classes', 'class_id', 1, fks);
  assert.ok(resRestrict.error);
  assert.equal(dbRestrict.classes.length, 1);
  assert.equal(dbRestrict.students.length, 2);

  const dbCascade = makeDb();
  const resCascade = deleteRows(dbCascade, 'students', 'student_id', 101, fks);
  assert.equal(resCascade.error, undefined);
  assert.deepEqual(resCascade.deleted, { students: 1, grades: 2 });
  assert.equal(dbCascade.students.length, 1);
  assert.equal(dbCascade.grades.length, 1);
});

test('countOrphans detects dangling foreign key references when FK constraints are missing', () => {
  const db = {
    students: [{ student_id: 102, full_name: 'Борис Георгиев' }],
    grades: [
      { grade_id: 501, student_id: 101, grade_value: 6 },
      { grade_id: 502, student_id: 101, grade_value: 5 },
      { grade_id: 503, student_id: 102, grade_value: 6 }
    ]
  };
  const implied = [{ table: 'grades', column: 'student_id', refTable: 'students', refColumn: 'student_id' }];
  const orphans = countOrphans(db, implied);
  assert.deepEqual(orphans, { grades: 2 });
});

test('analyzeFlatEvent detects update multiplicity and delete data loss on flat shop table', () => {
  const flat = [
    { client_name: 'ТехноПлюс', client_city: 'Пловдив', product_name: 'SSD 1TB', category_name: 'Памет', list_price: 145, sale_date: '2026-10-10', quantity: 2 },
    { client_name: 'ТехноПлюс', client_city: 'Пловдив', product_name: 'Мишка Pro', category_name: 'Периферия', list_price: 55, sale_date: '2026-10-12', quantity: 4 },
    { client_name: 'ТехноПлюс', client_city: 'Пловдив', product_name: 'Клавиатура', category_name: 'Периферия', list_price: 89, sale_date: '2026-10-14', quantity: 1 },
    { client_name: 'АлфаСофт', client_city: 'Бургас', product_name: 'Монитор 27', category_name: 'Дисплеи', list_price: 320, sale_date: '2026-10-16', quantity: 1 },
  ];

  const upd = analyzeFlatEvent(flat, { kind: 'update', where: { client_name: 'ТехноПлюс' } });
  assert.equal(upd.hitCount, 3);

  const del = analyzeFlatEvent(flat, {
    kind: 'delete',
    where: { client_name: 'АлфаСофт', product_name: 'Монитор 27' },
    watch: ['client_name', 'product_name', 'category_name'],
  });
  assert.equal(del.hitCount, 1);
  assert.deepEqual(del.lostValues, ['АлфаСофт', 'Монитор 27', 'Дисплеи']);
});

test('buildNormalizedTables deduplicates entities and reduces update touchpoints to one row', () => {
  const flat = [
    { client_name: 'ТехноПлюс', client_city: 'Пловдив', product_name: 'SSD 1TB', category_name: 'Памет', list_price: 145, sale_date: '2026-10-10', quantity: 2 },
    { client_name: 'ТехноПлюс', client_city: 'Пловдив', product_name: 'Мишка Pro', category_name: 'Периферия', list_price: 55, sale_date: '2026-10-12', quantity: 4 },
    { client_name: 'ТехноПлюс', client_city: 'Пловдив', product_name: 'Клавиатура', category_name: 'Периферия', list_price: 89, sale_date: '2026-10-14', quantity: 1 },
    { client_name: 'ОфисСтар', client_city: 'Варна', product_name: 'SSD 1TB', category_name: 'Памет', list_price: 145, sale_date: '2026-10-15', quantity: 3 },
  ];
  const columns = [
    { name: 'client_name', owner: 'clients' },
    { name: 'client_city', owner: 'clients' },
    { name: 'category_name', owner: 'categories' },
    { name: 'product_name', owner: 'products' },
    { name: 'list_price', owner: 'products' },
    { name: 'sale_date', owner: 'sold_items' },
    { name: 'quantity', owner: 'sold_items' },
  ];
  const owners = [
    { id: 'clients', name: 'Клиент', table: 'clients', key: 'client_name' },
    { id: 'categories', name: 'Категория', table: 'categories', key: 'category_name' },
    { id: 'products', name: 'Стока', table: 'products', key: 'product_name', refs: ['categories'] },
    { id: 'sold_items', name: 'Продажба', table: 'sold_items', key: 'sale_date', refs: ['clients', 'products'] },
  ];
  const assign = Object.fromEntries(columns.map((c) => [c.name, c.owner]));

  const { tables, countOccurrences } = buildNormalizedTables(flat, columns, owners, assign);
  assert.equal(tables.length, 4);
  assert.equal(tables.find((t) => t.name === 'clients')?.rows.length, 2);
  assert.equal(tables.find((t) => t.name === 'categories')?.rows.length, 2);
  assert.equal(tables.find((t) => t.name === 'products')?.rows.length, 3);
  assert.equal(tables.find((t) => t.name === 'sold_items')?.rows.length, 4);
  assert.equal(countOccurrences('client_city', 'Пловдив'), 1);
  assert.equal(countOccurrences('list_price', '145'), 1);
});


