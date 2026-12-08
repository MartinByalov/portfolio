// Pure evaluation engine for components/needs-model.ts (Lesson 27: Preliminary analysis & object selection).

export interface SpecProposal {
  id: string;
  statement: string;
  source: string;
  expectedKind: 'functional' | 'non-functional' | 'out-of-scope' | 'composite';
  whyCorrect: string;
  whyWrong: string;
}

export interface SpecAuditResult {
  allSelected: boolean;
  allCorrect: boolean;
  items: Array<{
    id: string;
    selected: string;
    pass: boolean;
    message: string;
  }>;
}

export function evaluateSpecAudit(
  proposals: SpecProposal[],
  selections: Record<string, string>
): SpecAuditResult {
  const items = proposals.map(p => {
    const selected = (selections[p.id] || '').trim();
    const pass = selected === p.expectedKind;
    let message = '';
    if (!selected) {
      message = 'Изберете ролята на това предложение в техническото задание.';
    } else if (pass) {
      message = p.whyCorrect;
    } else {
      message = p.whyWrong;
    }
    return { id: p.id, selected, pass, message };
  });

  return {
    allSelected: items.every(i => i.selected !== ''),
    allCorrect: items.length > 0 && items.every(i => i.pass),
    items
  };
}

export interface ExtractionField {
  id: string;
  label: string;
  sample: string;
  expectedOwner: string; // entity id or 'computed'
  whyWrong: string;
}

export interface ExtractionResult {
  complete: boolean;
  allCorrect: boolean;
  wrongFields: Array<{
    id: string;
    label: string;
    selected: string;
    reason: string;
  }>;
}

export function evaluateExtraction(
  fields: ExtractionField[],
  assignments: Record<string, string>
): ExtractionResult {
  const complete = fields.every(f => !!(assignments[f.id] || '').trim());
  const wrongFields: ExtractionResult['wrongFields'] = [];

  for (const f of fields) {
    const selected = (assignments[f.id] || '').trim();
    if (selected && selected !== f.expectedOwner) {
      wrongFields.push({
        id: f.id,
        label: f.label,
        selected,
        reason: f.whyWrong
      });
    }
  }

  return {
    complete,
    allCorrect: complete && wrongFields.length === 0,
    wrongFields
  };
}

export interface DomainEntitySlot {
  id: string;
  role: string;
  acceptedNames: string[];
  canonicalName: string;
}

const NON_OBJECT_TRAP_PATTERNS: Array<{ re: RegExp; reason: string }> = [
  {
    re: /^(среден\s+успех|обща\s+сума|стойност|сума|оборот|ддс|отстъпка|брой|общо)$/i,
    reason: 'Това е изчислима величина (резултат от формула или заявка), а не информационен обект.'
  },
  {
    re: /^(справка|отчет|удостоверение|бележка\s+справка|екран|форма|бутон|меню|таблица\s+ексел|печатен\s+документ)$/i,
    reason: 'Това е изходен документ или елемент от интерфейса, а не самостоятелен обект от предметната област.'
  },
  {
    re: /^(егн|име|адрес|телефон|дата|цена|количество|номер|код)$/i,
    reason: 'Това е отделна характеристика (поле), а не информационен обект.'
  }
];

export function normalizeName(raw: string): string {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[„“"']/g, '')
    .replace(/\s+/g, ' ');
}

export function validateDomainObjectName(
  slot: DomainEntitySlot,
  typedName: string
): { ok: boolean; error?: string } {
  const norm = normalizeName(typedName);
  if (!norm) {
    return { ok: false, error: `Въведете име за обекта: ${slot.role}.` };
  }

  for (const trap of NON_OBJECT_TRAP_PATTERNS) {
    if (trap.re.test(norm)) {
      return { ok: false, error: `„${typedName.trim()}“: ${trap.reason}` };
    }
  }

  const matched = slot.acceptedNames.some(acc => normalizeName(acc) === norm);
  if (!matched) {
    return {
      ok: false,
      error: `Името „${typedName.trim()}“ не отговаря на описанието („${slot.role}“). Опитайте с точно съществително като „${slot.canonicalName}“.`
    };
  }

  return { ok: true };
}

export interface DomainModelEvaluation {
  namesValid: boolean;
  fieldsComplete: boolean;
  fieldsValid: boolean;
  allSolved: boolean;
  nameErrors: string[];
  fieldErrors: Array<{ label: string; reason: string }>;
}

export function evaluateDomainModel(
  slots: DomainEntitySlot[],
  typedNames: Record<string, string>,
  fields: ExtractionField[],
  assignments: Record<string, string>
): DomainModelEvaluation {
  const nameErrors: string[] = [];
  for (const slot of slots) {
    const res = validateDomainObjectName(slot, typedNames[slot.id] || '');
    if (!res.ok && res.error) {
      nameErrors.push(res.error);
    }
  }

  const ext = evaluateExtraction(fields, assignments);

  return {
    namesValid: nameErrors.length === 0,
    fieldsComplete: ext.complete,
    fieldsValid: ext.allCorrect,
    allSolved: nameErrors.length === 0 && ext.allCorrect,
    nameErrors,
    fieldErrors: ext.wrongFields.map(w => ({ label: w.label, reason: w.reason }))
  };
}
