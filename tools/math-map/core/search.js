// Full-knowledge mathematical search engine (branches, lessons, theorems, lemmas, concepts, properties)

const KIND_KEYWORDS = {
  branch: 'дял раздел област тема branch section topic category',
  lesson: 'урок уроци тема lesson lessons topic',
  theorem: 'теорема теореми критерий закон правило формула theorem theorems criterion law rule formula',
  lemma: 'лема леми помощна теорема lemma lemmas',
  concept: 'понятие понятия дефиниция дефиниции определение аксиома аксиоми означение символ concept concepts definition definitions axiom axioms notation symbol',
  property: 'свойство свойства следствие парадокс неравенство property properties corollary paradox inequality',
};

const EXPLICIT_KIND_TRIGGERS = [
  { kind: 'lemma', tokens: ['лема', 'леми', 'lemma', 'lemmas'] },
  { kind: 'theorem', tokens: ['теорема', 'теореми', 'теорем', 'theorem', 'theorems', 'критерий', 'criterion'] },
  { kind: 'concept', tokens: ['понятие', 'понятия', 'дефиниция', 'определение', 'аксиома', 'аксиоми', 'означение', 'concept', 'definition', 'axiom', 'notation'] },
  { kind: 'property', tokens: ['свойство', 'свойства', 'следствие', 'парадокс', 'property', 'corollary', 'paradox'] },
  { kind: 'lesson', tokens: ['урок', 'уроци', 'lesson', 'lessons'] },
  { kind: 'branch', tokens: ['дял', 'раздел', 'branch', 'section'] },
];

export function stripLatex(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let s = raw;
  // Unwrap simple 2-arg fractions \frac{a}{b} -> a/b (up to 2 passes for nested)
  for (let i = 0; i < 2; i++) {
    s = s.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2');
  }
  s = s
    .replace(/\\(?:text|operatorname|mathrm|mathbf|mathit|mathbb|mathcal|vec|overline|underline|hat|bar|tilde)\{([^{}]*)\}/g, '$1')
    .replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, '√($2)')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\infty/g, '∞')
    .replace(/\\pi(?![a-zA-Z])/g, 'π')
    .replace(/\\alpha(?![a-zA-Z])/g, 'α')
    .replace(/\\beta(?![a-zA-Z])/g, 'β')
    .replace(/\\gamma(?![a-zA-Z])/g, 'γ')
    .replace(/\\theta(?![a-zA-Z])/g, 'θ')
    .replace(/\\lambda(?![a-zA-Z])/g, 'λ')
    .replace(/\\sigma(?![a-zA-Z])/g, 'σ')
    .replace(/\\mu(?![a-zA-Z])/g, 'μ')
    .replace(/\\Delta(?![a-zA-Z])/g, 'Δ')
    .replace(/\\nabla(?![a-zA-Z])/g, '∇')
    .replace(/\\partial(?![a-zA-Z])/g, '∂')
    .replace(/\\int(?![a-zA-Z])/g, '∫')
    .replace(/\\sum(?![a-zA-Z])/g, '∑')
    .replace(/\\prod(?![a-zA-Z])/g, '∏')
    .replace(/\\le(?![a-zA-Z])|\\leq(?![a-zA-Z])/g, '≤')
    .replace(/\\ge(?![a-zA-Z])|\\geq(?![a-zA-Z])/g, '≥')
    .replace(/\\neq(?![a-zA-Z])|\\ne(?![a-zA-Z])/g, '≠')
    .replace(/\\approx(?![a-zA-Z])/g, '≈')
    .replace(/\\equiv(?![a-zA-Z])/g, '≡')
    .replace(/\\iff(?![a-zA-Z])|\\Leftrightarrow(?![a-zA-Z])/g, '⇔')
    .replace(/\\implies(?![a-zA-Z])|\\Rightarrow(?![a-zA-Z])/g, '⇒')
    .replace(/\\to(?![a-zA-Z])|\\rightarrow(?![a-zA-Z])/g, '→')
    .replace(/\\cdot(?![a-zA-Z])/g, '·')
    .replace(/\\times(?![a-zA-Z])/g, '×')
    .replace(/\\pm(?![a-zA-Z])/g, '±')
    .replace(/\\circ(?![a-zA-Z])/g, '°')
    .replace(/\\in(?![a-zA-Z])/g, '∈')
    .replace(/\\subset(?![a-zA-Z])|\\subseteq(?![a-zA-Z])/g, '⊂')
    .replace(/\\(?:left|right|Big|big|Bigg|bigg|quad|qquad|limits|displaystyle)(?![a-zA-Z])/g, ' ')
    .replace(/\\[,;:!]/g, ' ')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\*\*([\s\S]+?)\*\*/g, '$1')
    .replace(/[$^{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return s;
}

function extractColonHeading(plainText, maxLen = 88) {
  if (!plainText) return null;
  const idx = plainText.indexOf(':');
  if (idx > 2 && idx <= maxLen) {
    const head = plainText.slice(0, idx).trim();
    if (head.length >= 3 && !/[.!?]/.test(head)) {
      return head;
    }
  }
  return null;
}

function shorten(text, maxLen = 84) {
  if (!text || text.length <= maxLen) return text || '';
  const cut = text.slice(0, maxLen).replace(/\s+\S*$/, '').trim();
  return `${cut || text.slice(0, maxLen).trim()}…`;
}

function detectKind(bgText, enText, defaultKind) {
  const hasLemma = /(?:^|[\s(„"'])лем[аи]/i.test(bgText) || /\blemma(?:s)?\b/i.test(enText);
  if (hasLemma) return 'lemma';

  if (defaultKind === 'property' || defaultKind === 'concept') {
    const hasTheorem =
      /(?:^|[\s(„"'])теорем[аи]/i.test(bgText) ||
      /\btheorem(?:s)?\b/i.test(enText);
    if (hasTheorem) return 'theorem';
  }
  return defaultKind;
}

function normalizeQueryTokens(query) {
  return String(query || '')
    .toLowerCase()
    .replace(/[.,;:!?()[\]{}"'„“”/\\]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function buildSearchIndex(allNodes, lessonsMap) {
  const entries = [];

  for (const node of allNodes) {
    if (node.type === 'branch') {
      const titleBg = node.title?.bg || '';
      const titleEn = node.title?.en || '';
      const descBg = stripLatex(node.description?.bg || '');
      const descEn = stripLatex(node.description?.en || '');
      entries.push({
        id: `branch:${node.path}`,
        kind: 'branch',
        path: node.path,
        sectionId: null,
        title: { bg: titleBg, en: titleEn },
        subtitle: { bg: shorten(descBg, 78), en: shorten(descEn, 78) },
        searchPrimary: `${titleBg} ${titleEn}`.toLowerCase(),
        searchSecondary: `${descBg} ${descEn} ${node.path}`.toLowerCase(),
      });
      continue;
    }

    if (node.type !== 'lesson') continue;
    const lesson = node.lesson || lessonsMap?.[node.path];
    if (!lesson) continue;

    const bg = lesson.bg || {};
    const en = lesson.en || {};
    const titleBg = bg.title || node.title?.bg || '';
    const titleEn = en.title || node.title?.en || '';
    const figBg = lesson.meta?.figure?.bg || '';
    const figEn = lesson.meta?.figure?.en || '';
    const yearBg = lesson.meta?.yearLabel?.bg || '';
    const yearEn = lesson.meta?.yearLabel?.en || '';
    const timelineBg = stripLatex(lesson.meta?.timelineNote?.bg || '');
    const timelineEn = stripLatex(lesson.meta?.timelineNote?.en || '');
    const historyBg = stripLatex(bg.history || '');
    const historyEn = stripLatex(en.history || '');

    const lessonSubBg = [figBg, yearBg].filter(Boolean).join(' · ');
    const lessonSubEn = [figEn, yearEn].filter(Boolean).join(' · ');

    // 1. Lesson entry itself
    entries.push({
      id: `lesson:${node.path}`,
      kind: 'lesson',
      path: node.path,
      sectionId: null,
      title: { bg: titleBg, en: titleEn },
      subtitle: { bg: lessonSubBg, en: lessonSubEn },
      searchPrimary: `${titleBg} ${titleEn} ${figBg} ${figEn}`.toLowerCase(),
      searchSecondary: `${historyBg} ${historyEn} ${timelineBg} ${timelineEn} ${yearBg} ${yearEn} ${node.path}`.toLowerCase(),
    });

    // 2. Main Theorem / Lemma of the lesson
    const thmBg = stripLatex(bg.theorem || '');
    const thmEn = stripLatex(en.theorem || '');
    if (thmBg || thmEn) {
      const thmKind = detectKind(thmBg, thmEn, 'theorem');
      const headBg = extractColonHeading(thmBg) || `Теорема: ${titleBg}`;
      const headEn = extractColonHeading(thmEn) || `Theorem: ${titleEn}`;
      entries.push({
        id: `theorem:${node.path}`,
        kind: thmKind,
        path: node.path,
        sectionId: 'mm-sec-theorem',
        title: { bg: headBg, en: headEn },
        subtitle: { bg: titleBg, en: titleEn },
        searchPrimary: `${headBg} ${headEn} ${titleBg} ${titleEn} ${figBg} ${figEn}`.toLowerCase(),
        searchSecondary: `${thmBg} ${thmEn}`.toLowerCase(),
      });
    }

    // 3. Axioms, Definitions & Concepts (axiomsList)
    const axBg = Array.isArray(bg.axiomsList) ? bg.axiomsList : [];
    const axEn = Array.isArray(en.axiomsList) ? en.axiomsList : [];
    const axCount = Math.max(axBg.length, axEn.length);
    for (let i = 0; i < axCount; i++) {
      const rawBg = stripLatex(axBg[i] || '');
      const rawEn = stripLatex(axEn[i] || '');
      const headBg = extractColonHeading(rawBg) || shorten(rawBg, 68);
      const headEn = extractColonHeading(rawEn) || shorten(rawEn, 68);
      if (!headBg && !headEn) continue;
      const itemKind = detectKind(headBg, headEn, 'concept');
      entries.push({
        id: `axiom:${node.path}:${i}`,
        kind: itemKind,
        path: node.path,
        sectionId: 'mm-sec-axioms',
        title: { bg: headBg || headEn, en: headEn || headBg },
        subtitle: { bg: titleBg, en: titleEn },
        searchPrimary: `${headBg} ${headEn}`.toLowerCase(),
        searchSecondary: `${rawBg} ${rawEn} ${titleBg} ${titleEn}`.toLowerCase(),
      });
    }

    // 4. Notation Concepts & Symbols
    const notBg = Array.isArray(bg.notation) ? bg.notation : [];
    const notEn = Array.isArray(en.notation) ? en.notation : [];
    const notCount = Math.max(notBg.length, notEn.length);
    for (let i = 0; i < notCount; i++) {
      const mBg = stripLatex(notBg[i]?.meaning || '');
      const mEn = stripLatex(notEn[i]?.meaning || '');
      const symBg = stripLatex(notBg[i]?.symbol || '');
      const symEn = stripLatex(notEn[i]?.symbol || '');
      const headBg = extractColonHeading(mBg);
      const headEn = extractColonHeading(mEn);
      // Only create dedicated concept entries when a crisp concept name exists or symbol is meaningful
      if (!headBg && !headEn && !symBg) continue;
      const labelBg = headBg || (symBg ? `${symBg} — ${shorten(mBg, 54)}` : shorten(mBg, 68));
      const labelEn = headEn || (symEn ? `${symEn} — ${shorten(mEn, 54)}` : shorten(mEn, 68));
      entries.push({
        id: `notation:${node.path}:${i}`,
        kind: 'concept',
        path: node.path,
        sectionId: 'mm-sec-notation',
        title: { bg: labelBg, en: labelEn },
        subtitle: { bg: titleBg, en: titleEn },
        searchPrimary: `${labelBg} ${labelEn} ${symBg} ${symEn}`.toLowerCase(),
        searchSecondary: `${mBg} ${mEn} ${titleBg} ${titleEn}`.toLowerCase(),
      });
    }

    // 5. Key Properties, Named Lemmas, Corollaries & Paradoxes
    const propBg = Array.isArray(bg.keyProperties) ? bg.keyProperties : [];
    const propEn = Array.isArray(en.keyProperties) ? en.keyProperties : [];
    const propCount = Math.max(propBg.length, propEn.length);
    for (let i = 0; i < propCount; i++) {
      const pTitleBg = stripLatex(propBg[i]?.title || '');
      const pTitleEn = stripLatex(propEn[i]?.title || '');
      if (!pTitleBg && !pTitleEn) continue;
      const pTextBg = stripLatex(propBg[i]?.text || '');
      const pTextEn = stripLatex(propEn[i]?.text || '');
      const pFormBg = stripLatex(propBg[i]?.formula || '');
      const itemKind = detectKind(pTitleBg, pTitleEn, 'property');
      entries.push({
        id: `prop:${node.path}:${i}`,
        kind: itemKind,
        path: node.path,
        sectionId: 'mm-sec-properties',
        title: { bg: pTitleBg || pTitleEn, en: pTitleEn || pTitleBg },
        subtitle: { bg: titleBg, en: titleEn },
        searchPrimary: `${pTitleBg} ${pTitleEn}`.toLowerCase(),
        searchSecondary: `${pTextBg} ${pTextEn} ${pFormBg} ${titleBg} ${titleEn} ${figBg} ${figEn}`.toLowerCase(),
      });
    }
  }

  return entries;
}

export function searchMathIndex(index, query, lang = 'bg', limit = 10) {
  const rawQuery = String(query || '').trim().toLowerCase();
  if (!rawQuery) return [];

  const tokens = normalizeQueryTokens(rawQuery);
  if (tokens.length === 0) return [];

  // Detect if user explicitly asked for a specific kind (e.g. "лема", "теорема", "понятие", "урок")
  const requestedKinds = new Set();
  for (const trig of EXPLICIT_KIND_TRIGGERS) {
    if (tokens.some((tok) => trig.tokens.some((kw) => kw.startsWith(tok) && tok.length >= 3))) {
      requestedKinds.add(trig.kind);
    }
  }

  const scored = [];
  for (const entry of index) {
    const kindWords = KIND_KEYWORDS[entry.kind] || '';
    const titleLocal = (entry.title?.[lang] || entry.title?.bg || '').toLowerCase();
    const titleAlt = (entry.title?.[lang === 'bg' ? 'en' : 'bg'] || '').toLowerCase();
    const combinedPrimary = `${entry.searchPrimary} ${kindWords}`;
    const combinedAll = `${combinedPrimary} ${entry.searchSecondary}`;

    let allMatch = true;
    let score = 0;

    for (const tok of tokens) {
      const inTitleLocal = titleLocal.includes(tok);
      const inTitleAlt = !inTitleLocal && titleAlt.includes(tok);
      const inPrimary = inTitleLocal || inTitleAlt || entry.searchPrimary.includes(tok);
      const inKind = kindWords.includes(tok);
      const inSecondary = entry.searchSecondary.includes(tok);

      if (!inPrimary && !inKind && !inSecondary) {
        allMatch = false;
        break;
      }

      if (inTitleLocal) {
        score += 34;
        if (titleLocal.startsWith(tok) || titleLocal.includes(` ${tok}`)) score += 14;
      } else if (inTitleAlt) {
        score += 24;
      } else if (inPrimary) {
        score += 18;
      }

      if (inKind) score += 16;
      if (inSecondary) score += 8;
    }

    if (!allMatch) continue;

    // Exact / full-phrase bonuses
    if (titleLocal === rawQuery || titleAlt === rawQuery) {
      score += 140;
    } else if (titleLocal.startsWith(rawQuery) || titleAlt.startsWith(rawQuery)) {
      score += 95;
    } else if (titleLocal.includes(rawQuery) || titleAlt.includes(rawQuery)) {
      score += 55;
    } else if (combinedAll.includes(rawQuery)) {
      score += 18;
    }

    // Explicit kind filter boost (e.g. searching "лема" puts Lemma entries first)
    if (requestedKinds.size > 0) {
      if (requestedKinds.has(entry.kind)) {
        score += 50;
      } else {
        score -= 10;
      }
    } else {
      // Natural relevance tie-breaker when no kind keyword was typed
      if (entry.kind === 'lesson') score += 12;
      else if (entry.kind === 'branch') score += 9;
      else if (entry.kind === 'theorem' || entry.kind === 'lemma') score += 7;
      else if (entry.kind === 'property') score += 4;
      else score += 2;
    }

    scored.push({ entry, score });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const aTitle = a.entry.title?.[lang] || '';
    const bTitle = b.entry.title?.[lang] || '';
    return aTitle.length - bTitle.length;
  });

  // Keep results diverse (avoid flooding all 10 slots with 5 concepts from the same lesson unless few matches exist)
  const results = [];
  const seenTitles = new Set();
  const perPathCount = new Map();

  for (const { entry } of scored) {
    const titleKey = `${entry.path}:${(entry.title?.[lang] || '').toLowerCase()}`;
    if (seenTitles.has(titleKey)) continue;
    const countForPath = perPathCount.get(entry.path) || 0;
    if (countForPath >= 2 && scored.length > limit * 2) continue;

    seenTitles.add(titleKey);
    perPathCount.set(entry.path, countForPath + 1);
    results.push(entry);
    if (results.length >= limit) break;
  }

  // Fallback fill if diversity cap left room
  if (results.length < limit) {
    for (const { entry } of scored) {
      if (results.includes(entry)) continue;
      const titleKey = `${entry.path}:${(entry.title?.[lang] || '').toLowerCase()}`;
      if (seenTitles.has(titleKey)) continue;
      seenTitles.add(titleKey);
      results.push(entry);
      if (results.length >= limit) break;
    }
  }

  return results;
}
