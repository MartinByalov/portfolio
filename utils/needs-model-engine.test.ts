import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateSpecAudit,
  evaluateExtraction,
  validateDomainObjectName,
  evaluateDomainModel,
  type SpecProposal,
  type ExtractionField,
  type DomainEntitySlot
} from '../dist/utils/needs-model-engine.js';

const SAMPLE_PROPOSALS: SpecProposal[] = [
  {
    id: 'p1',
    statement: 'Издаване на удостоверение (.docx) с име, ЕГН, клас и учебна година.',
    source: 'Секретар',
    expectedKind: 'functional',
    whyCorrect: 'Функционално изискване за изходен документ.',
    whyWrong: 'Удостоверението е основен изходен документ от обхвата на системата.'
  },
  {
    id: 'p2',
    statement: 'Достъп със служебни роли и резервно копие на school.db файла.',
    source: 'Администратор',
    expectedKind: 'non-functional',
    whyCorrect: 'Нефункционално изискване за сигурност и надеждност.',
    whyWrong: 'Ролите и архивирането описват сигурността, а не предметните обекти.'
  },
  {
    id: 'p3',
    statement: 'Запис на дневното обедно меню в ученическия стол.',
    source: 'Домакин',
    expectedKind: 'out-of-scope',
    whyCorrect: 'Извън обхвата на училищния дневник.',
    whyWrong: 'Менюто в стола не е част от учебния процес в SchoolDB.'
  }
];

test('evaluateSpecAudit validates incomplete, wrong, and complete classifications', () => {
  const partial = evaluateSpecAudit(SAMPLE_PROPOSALS, { p1: 'functional' });
  assert.equal(partial.allSelected, false);
  assert.equal(partial.allCorrect, false);

  const wrong = evaluateSpecAudit(SAMPLE_PROPOSALS, {
    p1: 'functional',
    p2: 'functional',
    p3: 'out-of-scope'
  });
  assert.equal(wrong.allSelected, true);
  assert.equal(wrong.allCorrect, false);
  assert.equal(wrong.items[1].pass, false);

  const correct = evaluateSpecAudit(SAMPLE_PROPOSALS, {
    p1: 'functional',
    p2: 'non-functional',
    p3: 'out-of-scope'
  });
  assert.equal(correct.allSelected, true);
  assert.equal(correct.allCorrect, true);
});

test('validateDomainObjectName catches non-object traps and validates synonyms', () => {
  const citySlot: DomainEntitySlot = {
    id: 'city',
    role: 'Населено място на клиента',
    acceptedNames: ['Град', 'Градове', 'Населено място'],
    canonicalName: 'Град'
  };

  assert.equal(validateDomainObjectName(citySlot, '').ok, false);
  const trap1 = validateDomainObjectName(citySlot, 'Обща сума');
  assert.equal(trap1.ok, false);
  assert.match(trap1.error || '', /изчислима величина/i);

  const trap2 = validateDomainObjectName(citySlot, 'Справка');
  assert.equal(trap2.ok, false);
  assert.match(trap2.error || '', /изходен документ/i);

  const wrongEntity = validateDomainObjectName(citySlot, 'Стока');
  assert.equal(wrongEntity.ok, false);

  assert.equal(validateDomainObjectName(citySlot, 'Град').ok, true);
  assert.equal(validateDomainObjectName(citySlot, ' населено място ').ok, true);
});

test('evaluateDomainModel requires valid object names and proper separation of computed fields', () => {
  const slots: DomainEntitySlot[] = [
    { id: 'city', role: 'Населено място', acceptedNames: ['Град'], canonicalName: 'Град' },
    { id: 'product', role: 'Артикул', acceptedNames: ['Вид стока', 'Стока'], canonicalName: 'Вид стока' }
  ];
  const fields: ExtractionField[] = [
    { id: 'f1', label: 'Име на град', sample: 'Пловдив', expectedOwner: 'city', whyWrong: 'Описва града.' },
    { id: 'f2', label: 'Единична цена', sample: '12.50 €', expectedOwner: 'product', whyWrong: 'Описва стоката.' },
    { id: 'f3', label: 'Стойност на реда', sample: '125.00 €', expectedOwner: 'computed', whyWrong: 'Пресмята се.' }
  ];

  const badComputed = evaluateDomainModel(
    slots,
    { city: 'Град', product: 'Вид стока' },
    fields,
    { f1: 'city', f2: 'product', f3: 'product' }
  );
  assert.equal(badComputed.namesValid, true);
  assert.equal(badComputed.fieldsValid, false);
  assert.equal(badComputed.allSolved, false);

  const good = evaluateDomainModel(
    slots,
    { city: 'Град', product: 'Вид стока' },
    fields,
    { f1: 'city', f2: 'product', f3: 'computed' }
  );
  assert.equal(good.allSolved, true);
});
