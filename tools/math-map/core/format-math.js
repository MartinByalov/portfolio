// Pure typographic formatting helpers for Math Map lessons, worked examples, solutions, and lab notes.

const ABBREV_RE =
  /(?:^|[\s(„"'])(?:г|т|пр|ок|в|стр|гл|ч|бр|н\.е|т\.е|т\.нар|др|e\.g|i\.e|vs|approx|fig|no|dr|st|mr|mrs|prof|etc|al)\.$/i;

const PROSE_NO_COLON_END_RE =
  /(?:^|\s)(?:за|на|от|при|в|във|с|със|до|по|към|и|или|но|а|че|като|да|е|са|бяха|беше|има|дават|дава|то|ако|когато|където|for|of|with|to|in|on|at|by|from|and|or|is|are|was|were|be|that|so|if|when|where|giving|gives|gives us|equals|becomes)$/i;

/**
 * Splits a string containing $...$ / $$...$$ math into logical sentences
 * without ever splitting inside math delimiters, decimals, ellipsis, or abbreviations.
 */
export function splitIntoSentences(raw) {
  const text = String(raw || '').trim();
  if (!text) return [];

  const out = [];
  let start = 0;
  let inMath = false;
  let isDisplay = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    // Explicit line break outside math forces a new row
    if (!inMath && ch === '\n') {
      const part = text.slice(start, i).trim();
      if (part) out.push(part);
      start = i + 1;
      continue;
    }

    if (ch === '$' && text[i - 1] !== '\\') {
      if (!inMath) {
        if (text[i + 1] === '$') {
          inMath = true;
          isDisplay = true;
          i++;
        } else {
          inMath = true;
          isDisplay = false;
        }
      } else if (isDisplay) {
        if (text[i + 1] === '$') {
          inMath = false;
          isDisplay = false;
          i++;
        }
      } else {
        inMath = false;
      }
      continue;
    }

    if (inMath) continue;

    if (ch === '.' || ch === '!' || ch === '?') {
      // Skip ellipsis (...)
      if (ch === '.' && (text[i - 1] === '.' || text[i + 1] === '.')) continue;
      // Skip decimal numbers like 3.14
      if (ch === '.' && /\d/.test(text[i - 1] || '') && /\d/.test(text[i + 1] || '')) continue;

      // Require whitespace after terminal punctuation
      if (!/\s/.test(text[i + 1] || '')) continue;

      // Check abbreviations like "г.", "см.", "e.g."
      const prefix = text.slice(start, i + 1);
      if (ch === '.' && ABBREV_RE.test(prefix)) continue;

      // Skip numbered list markers like "1. " at start of fragment
      if (ch === '.' && /^\s*\d+\.$/.test(prefix)) continue;

      // Look ahead to first non-space character
      let j = i + 1;
      while (j < text.length && /\s/.test(text[j])) j++;
      const nextCh = text[j] || '';
      if (!nextCh) continue;

      // Split only if next sentence starts cleanly with uppercase, math, bold, inline ref, quote, paren, or digit
      if (/[А-ЯЁA-Z$"„“(0-9*[]/.test(nextCh)) {
        const segment = text.slice(start, i + 1).trim();
        if (segment) out.push(segment);
        start = j;
        i = j - 1;
      }
    }
  }

  const tail = text.slice(start).trim();
  if (tail) out.push(tail);
  return out;
}

/**
 * Decides whether an inline LaTeX expression inside a worked example or solution
 * is a multi-step equation chain that reads far better as a centered display equation strip.
 */
export function isPromotableEquation(expr) {
  const s = String(expr || '').trim();
  if (!s) return false;
  if (/\\begin\{/.test(s)) return true;

  const eqCount = (s.match(/=/g) || []).length;
  const hasArrow = /\\(?:implies|iff|Longrightarrow|Longleftrightarrow)/.test(s);
  const hasHeavyOp = /\\(?:frac|dfrac|int|sum|prod|lim|sqrt)/.test(s);

  if (s.length >= 46 && (eqCount >= 2 || hasArrow)) return true;
  if (s.length >= 60 && (eqCount >= 1 || hasHeavyOp)) return true;
  return false;
}

/**
 * Converts a single sentence into alternating text and promoted display-equation blocks
 * for worked examples and exercise solutions, preventing cramped wrapping and orphan periods.
 */
export function buildStructuredBlocks(raw) {
  const sentences = splitIntoSentences(raw);
  const blocks = [];

  for (const sentence of sentences) {
    // Find inline $...$ (not $$...$$) candidates in this sentence
    const matches = [];
    const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
    let m;
    while ((m = re.exec(sentence)) !== null) {
      matches.push({
        start: m.index,
        end: re.lastIndex,
        isDisplay: m[1] !== undefined,
        expr: m[1] !== undefined ? m[1] : m[2],
      });
    }

    // Helper: check whether a token sits inside an open **...** or [[...]] markup span
    const inspectMarkupAt = (pos, endPos) => {
      let inBold = false;
      let inLink = false;
      let inMath = false;
      let isDisp = false;
      for (let i = 0; i < pos; i++) {
        const ch = sentence[i];
        if (ch === '$' && sentence[i - 1] !== '\\') {
          if (!inMath) {
            if (sentence[i + 1] === '$') { inMath = true; isDisp = true; i++; }
            else { inMath = true; isDisp = false; }
          } else if (isDisp && sentence[i + 1] === '$') {
            inMath = false; isDisp = false; i++;
          } else if (!isDisp) {
            inMath = false;
          }
          continue;
        }
        if (inMath) continue;
        if (ch === '*' && sentence[i + 1] === '*') {
          inBold = !inBold;
          i++;
        } else if (ch === '[' && sentence[i + 1] === '[') {
          inLink = true;
          i++;
        } else if (inLink && ch === ']' && sentence[i + 1] === ']') {
          inLink = false;
          i++;
        }
      }
      const directlyWrappedBold =
        inBold &&
        sentence.slice(0, pos).endsWith('**') &&
        sentence.slice(endPos).startsWith('**');
      return { inBold, inLink, directlyWrappedBold };
    };

    // Determine which matches should be rendered as standalone display blocks
    const promoted = matches.filter((tok) => {
      const markup = inspectMarkupAt(tok.start, tok.end);
      if (markup.inLink) return false;
      if (markup.inBold && !markup.directlyWrappedBold) return false;

      if (tok.isDisplay) {
        tok.wrappedInBold = markup.directlyWrappedBold;
        return true;
      }
      if (!isPromotableEquation(tok.expr)) return false;

      let before = sentence.slice(0, tok.start).trim();
      let after = sentence.slice(tok.end).trim();
      if (markup.directlyWrappedBold) {
        before = before.slice(0, -2).trim();
        after = after.slice(2).trim();
      }

      // Never promote if wrapped inside parentheses like ($...$)
      if (before.endsWith('(') && after.startsWith(')')) return false;

      // Never split a paired clause on a dangling conjunction ("... и $...$", "... and $...$")
      if (/(?:^|\s)(?:и|или|но|а|and|or|but|с|със|with)$/i.test(before.replace(/\*\*/g, '').trim())) {
        return false;
      }

      // Promote cleanly when the equation concludes the sentence (only optional . / ! / ? after)
      // OR when preceded by a colon / start of sentence and followed by punctuation
      const endsCleanly = /^[.!?]?$/.test(after);
      const startsCleanly = before === '' || /[:.]$/.test(before);
      const hasIntroVerb =
        /(?:Пресмятаме|Изчисляваме|Намираме|Решаваме|Интегрираме|Диференцираме|Получаваме|Заместваме|Проверяваме|Доказваме|Compute|Evaluate|Calculate|Solve|Integrate|Differentiate|Substituting|Check|We get|This gives)$/i.test(
          before.replace(/\*\*/g, '').trim()
        );

      tok.wrappedInBold = markup.directlyWrappedBold;
      return endsCleanly || (startsCleanly && /^[,.:;!?]?$/.test(after)) || (hasIntroVerb && endsCleanly);
    });

    if (promoted.length === 0) {
      blocks.push({ kind: 'text', text: sentence });
      continue;
    }

    let cursor = 0;
    for (const tok of promoted) {
      let rawLead = sentence.slice(cursor, tok.start);
      if (tok.wrappedInBold) {
        rawLead = rawLead.replace(/\*\*\s*$/, '');
      }
      let lead = rawLead.trim();
      if (lead) {
        // If a standalone intro phrase leads directly into a display block, add a neat colon when natural
        const plainLead = lead.replace(/\*\*/g, '').trim();
        if (!/[:.,!?]$/.test(plainLead) && !PROSE_NO_COLON_END_RE.test(plainLead)) {
          lead += ':';
        }
        blocks.push({ kind: 'text', text: lead });
      }
      blocks.push({ kind: 'display', expr: tok.expr.trim() });
      cursor = tok.end;
      if (tok.wrappedInBold && sentence.slice(cursor).startsWith('**')) {
        cursor += 2;
      }

      // Absorb a lone trailing period/exclamation right after a promoted display equation
      // so we never leave an orphan "." sitting below the equation card.
      const rest = sentence.slice(cursor);
      const punctMatch = rest.match(/^\s*[.]\s*/);
      if (punctMatch && cursor + punctMatch[0].length >= sentence.length) {
        cursor = sentence.length;
      }
    }

    const tail = sentence.slice(cursor).trim();
    if (tail && !/^[.,:]+$/.test(tail)) {
      blocks.push({ kind: 'text', text: tail });
    }
  }

  return blocks;
}

/**
 * Tokenizes a raw string into text, display math, and inline math tokens,
 * binding immediately adjacent trailing punctuation (.,:?!)) to inline math
 * so punctuation never detaches or orphans onto a new line.
 */
export function tokenizeMathText(raw) {
  const text = String(raw || '');
  const tokens = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$([.,:?!)\]]*)/g;
  let last = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      tokens.push({ kind: 'text', value: text.slice(last, match.index) });
    }
    if (match[1] !== undefined) {
      tokens.push({ kind: 'display', expr: match[1] });
    } else {
      tokens.push({
        kind: 'inline',
        expr: match[2],
        trailingPunct: match[3] || '',
      });
    }
    last = regex.lastIndex;
  }

  if (last < text.length) {
    tokens.push({ kind: 'text', value: text.slice(last) });
  }
  return tokens;
}

/**
 * Upgrades raw Unicode prime (′) and double-prime (″) characters inside SVG
 * <text>...</text> elements into properly superscripted KaTeX_Main <tspan>
 * elements so primes sit cleanly at shoulder height instead of baseline height.
 */
export function formatSvgPrimes(svgMarkup) {
  const src = String(svgMarkup || '');
  if (!/[′″]/.test(src)) return src;
  const singleSpan = '<tspan class="mm-sym-prime" baseline-shift="super" font-size="74%">′</tspan>';
  const doubleSpan = '<tspan class="mm-sym-prime" baseline-shift="super" font-size="74%">′′</tspan>';

  return src.replace(/<text\b[^>]*>[\s\S]*?<\/text>/g, (textBlock) => {
    const parts = textBlock.split(/(<[^>]+>)/g);
    let insidePrimeSpan = false;
    return parts
      .map((part) => {
        if (part.startsWith('<')) {
          if (/^<tspan\b[^>]*\bmm-sym-prime\b/.test(part)) {
            insidePrimeSpan = true;
          } else if (/^<\/tspan\s*>/.test(part)) {
            insidePrimeSpan = false;
          }
          return part;
        }
        if (insidePrimeSpan || !/[′″]/.test(part)) return part;
        return part.replace(/[′″]/g, (ch) => (ch === '″' ? doubleSpan : singleSpan));
      })
      .join('');
  });
}

/**
 * Formats already HTML-escaped strings so prime (′) and double-prime (″)
 * render as crisp mathematical superscripts in HTML headings, labels, and captions.
 */
export function formatHtmlPrimes(escapedHtml) {
  const src = String(escapedHtml || '');
  if (!/[′″]/.test(src)) return src;
  return src
    .split(/(<[^>]+>)/g)
    .map((part, idx, arr) => {
      if (part.startsWith('<')) return part;
      const prev = arr[idx - 1] || '';
      if (/^<sup\b[^>]*\bmm-html-prime\b/.test(prev)) return part;
      return part.replace(/[′″]/g, (ch) =>
        ch === '″'
          ? '<sup class="mm-html-prime">′′</sup>'
          : '<sup class="mm-html-prime">′</sup>'
      );
    })
    .join('');
}

