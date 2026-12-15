import { source, fail } from './util.js';
import { rightsEvidence } from '../rights.js';
import type { FolyRawDiscovery, FolySource, JsonFetcher } from '../types.js';

interface OpenTdbQuestion {
  type: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  category: string;
  difficulty: string;
}

const license = 'https://creativecommons.org/licenses/by-sa/4.0/';
let pending: Promise<void> | null = null;
let lastRequest = 0;
const queue: OpenTdbQuestion[] = [];

// The provider allows one request per IP per five seconds. Batch questions and serialize this page's callers.
async function nextQuestion(json: JsonFetcher): Promise<OpenTdbQuestion> {
  const first = queue.shift();
  if (first) return first;
  if (!pending) {
    pending = (async () => {
      await new Promise((resolve) => setTimeout(resolve, Math.max(0, 5100 - (Date.now() - lastRequest))));
      lastRequest = Date.now();
      const result = await json('https://opentdb.com/api.php?amount=10&encode=url3986');
      if (result.response_code !== 0 || !Array.isArray(result.results)) fail(`Trivia unavailable (code ${result.response_code})`);
      queue.push(...(result.results as OpenTdbQuestion[]));
    })().finally(() => {
      pending = null;
    });
  }
  await pending;
  const next = queue.shift();
  if (!next) return fail('No trivia questions');
  return next;
}

const sources: FolySource[] = [
  source('opentdb', 'Open Trivia DB', 'Trivia', async ({ json, random = Math.random }) => {
    const row = await nextQuestion(json);
    if (
      !['multiple', 'boolean'].includes(row.type) ||
      !Array.isArray(row.incorrect_answers) ||
      ![row.question, row.correct_answer, row.category, row.difficulty, ...row.incorrect_answers].every(
        (value) => typeof value === 'string' && value.trim()
      ) ||
      row.incorrect_answers.length !== (row.type === 'boolean' ? 1 : 3)
    ) {
      return fail('Invalid trivia schema');
    }
    const decode = decodeURIComponent;
    const options = [row.correct_answer, ...row.incorrect_answers].map(decode);
    if (new Set(options.map((value) => value.trim())).size !== options.length) return fail('Duplicate trivia answers');
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    const raw: FolyRawDiscovery = {
      kind: 'question',
      title: decode(row.question),
      subject: decode(row.category),
      subtitle: decode(row.difficulty),
      options,
      reveal: decode(row.correct_answer),
      url: 'https://opentdb.com/',
      credit: 'Open Trivia DB · CC BY-SA 4.0',
    };
    raw.rights = rightsEvidence({
      ...raw,
      metadataLicense: 'CC_BY_SA',
      metadataLicenseUrl: license,
      mediaLicense: undefined,
      mediaLicenseUrl: undefined,
      image: undefined,
      thumb: undefined,
      evidence: 'https://opentdb.com/api_config.php',
      creator: 'Open Trivia DB contributors',
      attribution: raw.credit,
      mediaTitle: raw.title,
      changes: 'Question and answers unchanged; answer hidden until revealed.',
      deliveryMode: undefined,
      retention: undefined,
    });
    return raw;
  }),
];

export default sources;
