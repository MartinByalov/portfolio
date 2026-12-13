// Validator for Math Map lessons (bilingual completeness, jargon check, links, and LaTeX escapes)
import { BRANCHES, LESSONS } from '../content/manifest.js';
import { buildTree, findNodeByPath } from '../core/tree.js';

const FORBIDDEN_WORDS = ['очевидно', 'тривиално', 'значи', 'obviously', 'trivially'];
const UNESCAPED_CMD_RE = /(?<![\\a-zA-Z])(?:neq|mid|cdot|operatorname|times|begin|end|rightarrow|leftarrow|leftrightarrow)\b/;
const CONTROL_CHAR_RE = /[\x08\x09\x0c\x0d]/; // accidental \b, \t, \f, \r from unescaped LaTeX

const errors = [];
const ids = new Set();
const allLessonPaths = new Set(Object.keys(LESSONS));
const tree = buildTree(BRANCHES, LESSONS);

function checkLatexStrings(relPath, lang, field, value) {
  const str = String(value || '');
  const dollarMatches = str.match(/(?<!\\)\$/g) || [];
  if (dollarMatches.length % 2 !== 0) {
    errors.push(`[${relPath}] Unbalanced $ math delimiter in ${lang}.${field}`);
  }
  if (CONTROL_CHAR_RE.test(str)) {
    errors.push(`[${relPath}] Control character (unescaped LaTeX) in ${lang}.${field}: ${str.slice(0, 80)}`);
  }
  const mathRegex = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m;
  while ((m = mathRegex.exec(str)) !== null) {
    const mathBody = m[1] !== undefined ? m[1] : m[2];
    if (UNESCAPED_CMD_RE.test(mathBody)) {
      errors.push(`[${relPath}] Broken or unescaped LaTeX command in ${lang}.${field}: ${mathBody.slice(0, 80)}`);
    }
  }
}

function checkStyleRules(relPath, lang, field, value) {
  const str = String(value || '');
  if (/[—–]/.test(str)) {
    errors.push(`[${relPath}] Long dash found in ${lang}.${field}`);
  }
  if (str.includes(';')) {
    errors.push(`[${relPath}] Semicolon found in ${lang}.${field}`);
  }
}

for (const [relPath, data] of Object.entries(LESSONS)) {
  if (!findNodeByPath(tree, relPath)) {
    errors.push(`[${relPath}] Not reachable in built tree`);
  }

  if (!data?.meta?.id) {
    errors.push(`[${relPath}] Missing meta.id`);
  } else if (ids.has(data.meta.id)) {
    errors.push(`[${relPath}] Duplicate id: ${data.meta.id}`);
  } else {
    ids.add(data.meta.id);
  }

  if (!Number.isFinite(data?.meta?.year)) {
    errors.push(`[${relPath}] Missing numeric meta.year for timeline`);
  }

  for (const lang of ['bg', 'en']) {
    const content = data[lang];
    if (!content) {
      errors.push(`[${relPath}] Missing ${lang} content`);
      continue;
    }
    if (!content.title || !content.history || !content.axiomsAndDefinitions || !content.theorem) {
      errors.push(`[${relPath}] Incomplete required fields in ${lang}`);
    }
    checkLatexStrings(relPath, lang, 'history', content.history);
    checkLatexStrings(relPath, lang, 'axiomsAndDefinitions', content.axiomsAndDefinitions);
    checkLatexStrings(relPath, lang, 'theorem', content.theorem);
    checkStyleRules(relPath, lang, 'history', content.history);
    checkStyleRules(relPath, lang, 'axiomsAndDefinitions', content.axiomsAndDefinitions);
    checkStyleRules(relPath, lang, 'theorem', content.theorem);
    if (data.meta?.timelineNote?.[lang]) {
      checkLatexStrings(relPath, lang, 'meta.timelineNote', data.meta.timelineNote[lang]);
      checkStyleRules(relPath, lang, 'meta.timelineNote', data.meta.timelineNote[lang]);
    }
    if (data.interactive?.title?.[lang]) {
      checkLatexStrings(relPath, lang, 'interactive.title', data.interactive.title[lang]);
      checkStyleRules(relPath, lang, 'interactive.title', data.interactive.title[lang]);
    }
    if (data.interactive?.intro?.[lang]) {
      checkLatexStrings(relPath, lang, 'interactive.intro', data.interactive.intro[lang]);
      checkStyleRules(relPath, lang, 'interactive.intro', data.interactive.intro[lang]);
    }

    if (!Array.isArray(content.notation) || content.notation.length === 0) {
      errors.push(`[${relPath}] Missing notation guide in ${lang}`);
    } else {
      content.notation.forEach((item, idx) => {
        if (!item?.symbol || !item?.meaning) {
          errors.push(`[${relPath}] notation[${idx}] missing symbol/meaning in ${lang}`);
        }
        checkLatexStrings(relPath, lang, `notation[${idx}].symbol`, `$$${item?.symbol || ''}$$`);
        checkStyleRules(relPath, lang, `notation[${idx}].symbol`, item?.symbol || '');
        checkLatexStrings(relPath, lang, `notation[${idx}].meaning`, item?.meaning || '');
        checkStyleRules(relPath, lang, `notation[${idx}].meaning`, item?.meaning || '');
      });
    }

    (content.axiomsList || []).forEach((item, idx) => {
      checkLatexStrings(relPath, lang, `axiomsList[${idx}]`, item);
      checkStyleRules(relPath, lang, `axiomsList[${idx}]`, item);
    });

    if (!content.proof?.length) {
      errors.push(`[${relPath}] Missing proof steps in ${lang}`);
    } else {
      content.proof.forEach((p, idx) => {
        if (!p.step || !p.reason) {
          errors.push(`[${relPath}] Proof step ${idx + 1} missing step/reason in ${lang}`);
        }
        checkLatexStrings(relPath, lang, `proof[${idx}].step`, p.step);
        checkLatexStrings(relPath, lang, `proof[${idx}].reason`, p.reason);
        checkStyleRules(relPath, lang, `proof[${idx}].step`, p.step);
        checkStyleRules(relPath, lang, `proof[${idx}].reason`, p.reason);
        if (p.formula) {
          checkLatexStrings(relPath, lang, `proof[${idx}].formula`, `$$${p.formula}$$`);
          checkStyleRules(relPath, lang, `proof[${idx}].formula`, p.formula);
        }
      });
    }

    (content.keyProperties || []).forEach((prop, idx) => {
      if (!prop.title || !prop.text) {
        errors.push(`[${relPath}] keyProperties[${idx}] missing title/text in ${lang}`);
      }
      checkStyleRules(relPath, lang, `keyProperties[${idx}].title`, prop.title);
      checkLatexStrings(relPath, lang, `keyProperties[${idx}].text`, prop.text);
      checkStyleRules(relPath, lang, `keyProperties[${idx}].text`, prop.text);
      if (prop.formula) {
        checkLatexStrings(relPath, lang, `keyProperties[${idx}].formula`, `$$${prop.formula}$$`);
        checkStyleRules(relPath, lang, `keyProperties[${idx}].formula`, prop.formula);
      }
    });

    (content.examples || []).forEach((ex, idx) => {
      checkLatexStrings(relPath, lang, `examples[${idx}]`, ex);
      checkStyleRules(relPath, lang, `examples[${idx}]`, ex);
    });
    (content.exercises || []).forEach((ex, idx) => {
      checkLatexStrings(relPath, lang, `exercises[${idx}].question`, ex.question);
      checkLatexStrings(relPath, lang, `exercises[${idx}].solution`, ex.solution);
      checkStyleRules(relPath, lang, `exercises[${idx}].question`, ex.question);
      checkStyleRules(relPath, lang, `exercises[${idx}].solution`, ex.solution);
    });

    const fullText = JSON.stringify(content).toLowerCase();
    for (const word of FORBIDDEN_WORDS) {
      const re = new RegExp(`(?<!\\p{L})${word}(?!\\p{L})`, 'u');
      if (re.test(fullText)) {
        errors.push(`[${relPath}] Forbidden jargon "${word}" found in ${lang}`);
      }
    }
  }

  if ((data.bg.notation?.length || 0) !== (data.en.notation?.length || 0)) {
    errors.push(`[${relPath}] notation count mismatch between BG and EN`);
  }
  if (data.bg.proof.length !== data.en.proof.length) {
    errors.push(`[${relPath}] Proof step count mismatch between BG and EN`);
  }
  if ((data.bg.keyProperties?.length || 0) !== (data.en.keyProperties?.length || 0)) {
    errors.push(`[${relPath}] keyProperties count mismatch between BG and EN`);
  }
  if (data.bg.exercises.length !== data.en.exercises.length) {
    errors.push(`[${relPath}] Exercise count mismatch between BG and EN`);
  }

  for (const link of [...data.meta.prerequisites, ...data.meta.next]) {
    if (!allLessonPaths.has(link)) {
      errors.push(`[${relPath}] Broken link: ${link}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Math Map validation failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`Math Map validation passed: ${allLessonPaths.size} lessons, ${Object.keys(BRANCHES).length} branches checked.`);
