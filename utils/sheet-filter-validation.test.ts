import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  matchColumnFilter,
  matchAdvancedCriteriaRow,
  parseListSource,
  validateCellValue,
  type ValidationRule,
} from '../dist/utils/sheet-filter-validation.js';

describe('sheet-filter-validation', () => {
  it('filters numeric values with single Greater Than criterion (Задача 1)', () => {
    const filter = { kind: 'custom' as const, op1: 'gt' as const, val1: '200000', logic: 'and' as const };
    assert.equal(matchColumnFilter(230252, filter), true);
    assert.equal(matchColumnFilter(200000, filter), false);
    assert.equal(matchColumnFilter(120702, filter), false);
  });

  it('distinguishes OR vs AND for two-bound density filter < 50 or > 70 (Задача 2)', () => {
    const orFilter = {
      kind: 'custom' as const,
      op1: 'lt' as const,
      val1: '50',
      logic: 'or' as const,
      op2: 'gt' as const,
      val2: '70',
    };
    const andFilter = { ...orFilter, logic: 'and' as const };

    assert.equal(matchColumnFilter(43.65, orFilter), true);
    assert.equal(matchColumnFilter(82.14, orFilter), true);
    assert.equal(matchColumnFilter(59.66, orFilter), false);

    // Impossible interval with AND produces 0 matches
    assert.equal(matchColumnFilter(43.65, andFilter), false);
    assert.equal(matchColumnFilter(82.14, andFilter), false);
  });

  it('evaluates Advanced Filter criteria row with repeated column headers (Задача 3)', () => {
    const criteriaHeaders = ['Район', 'Площ (кв.км.)', 'Население', 'Население'];
    const criteriaRow = ['Северозападен', '>3500', '>100000', '<300000'];

    const vratsa = {
      'Област': 'Враца',
      'Район': 'Северозападен',
      'Площ (кв.км.)': 3620,
      'Население': 180563,
    };
    const vidin = {
      'Област': 'Видин',
      'Район': 'Северозападен',
      'Площ (кв.км.)': 3033,
      'Население': 99454,
    };
    const plovdiv = {
      'Област': 'Пловдив',
      'Район': 'Южен централен',
      'Площ (кв.км.)': 5962,
      'Население': 700542,
    };

    assert.equal(matchAdvancedCriteriaRow(vratsa, criteriaHeaders, criteriaRow), true);
    assert.equal(matchAdvancedCriteriaRow(vidin, criteriaHeaders, criteriaRow), false);
    assert.equal(matchAdvancedCriteriaRow(plovdiv, criteriaHeaders, criteriaRow), false);
  });

  it('validates whole number range 1..30 and list items (Задачи 4 и 5)', () => {
    const dateRule: ValidationRule = {
      range: 'D2:D8',
      allow: 'whole',
      operator: 'between',
      min: '1',
      max: '30',
    };
    assert.equal(validateCellValue('15', dateRule), true);
    assert.equal(validateCellValue('1', dateRule), true);
    assert.equal(validateCellValue('30', dateRule), true);
    assert.equal(validateCellValue('34', dateRule), false);
    assert.equal(validateCellValue('12,5', dateRule), false);

    const listRule: ValidationRule = {
      range: 'B2:B8',
      allow: 'list',
      source: 'Учебник; Химикал; Бележник',
    };
    assert.deepEqual(parseListSource(listRule.source), ['Учебник', 'Химикал', 'Бележник']);
    assert.equal(validateCellValue('Учебник', listRule), true);
    assert.equal(validateCellValue('Тетрадка', listRule), false);
  });
});
