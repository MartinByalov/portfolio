// One shared Python worker for the page: run, stop, time limits and Bulgarian error hints
//
// Authoring rules for Python checks in lesson JSON:
//  - prefer outputIncludes for plain words; use outputRegex when the order or the format matters;
//  - every numeric check uses outputRegex with digit boundaries, e.g. (?<![\d.])5\.85(?![\d]),
//    and gives the readable text in "expected";
//  - every check has a Bulgarian hint that points to the idea, not to the answer.

export type RunStatus = 'ok' | 'error' | 'stopped' | 'timeout' | 'load-timeout' | 'load-error' | 'busy';

export interface RunResult {
  status: RunStatus;
  stdout: string;
  stderr: string;
  error: string;
  images?: string[];
}

// A reply from the worker. Which fields are present depends on the type.
export interface WorkerMessage {
  id?: number;
  type?: string;
  stream?: string;
  text?: string;
  data?: string;
  error?: string;
  message?: string;
  names?: string[];
}

interface FinishOptions {
  restart: boolean;
}

interface ActiveRequest {
  receive(message: WorkerMessage): void;
  finish(status: RunStatus, options?: FinishOptions): void;
}

export const LOAD_LIMIT_MS = 60000;
export const RUN_LIMIT_MS = 10000;
// the first download of NumPy, Pandas or Matplotlib is much larger than Python itself
export const PACKAGE_LIMIT_MS = 180000;

const HINTS: Record<string, string> = {
  SyntaxError: 'Проверете скобите, кавичките и двоеточието в края на реда.',
  IndentationError: 'Проверете отстъпите: редовете в един блок започват с еднакъв брой интервали.',
  NameError: 'Име, което Python не познава: проверете правописа и дали променливата е създадена преди това.',
  TypeError: 'Операция с неподходящ тип, например събиране на текст и число. Преобразувайте с str() или int().',
  ValueError: 'Стойността не може да се преобразува, например int() на текст, който не е число.',
  ZeroDivisionError: 'Деление на нула. Проверете делителя, преди да делите.',
  IndexError: 'Индекс извън списъка. Първият елемент е с индекс 0, последният е len(списък) - 1.',
  KeyError: 'Няма такъв ключ в речника. Проверете ключа или използвайте .get().',
  AttributeError: 'Тази стойност няма такъв метод или свойство. Проверете името и скобите след метода.',
  StopIteration: 'Елементите свършиха: next() няма какво повече да върне.',
  FileNotFoundError: 'Няма такъв файл. Проверете името и дали файлът е създаден.',
  UnboundLocalError: 'Променливата се използва във функцията, преди да получи стойност там. Атрибут на обект се пише със self.',
  EOFError: 'Няма повече редове в полето „Вход“. Добавете по един ред за всяко извикване на input().',
  ModuleNotFoundError: 'Този модул не е наличен в браузъра. Проверете името или опитайте в PyCharm.',
  'sqlite3.OperationalError': 'Базата не приема заявката: проверете имената на таблицата и колоните и броя на въпросителните.',
  'sqlite3.ProgrammingError': 'Броят на стойностите трябва да съвпада с броя на въпросителните в заявката.'
};

// Messages that need a more precise hint than their error type gives
const MESSAGE_HINTS: [RegExp, string][] = [
  [/does not support item assignment/, 'Тази стойност не може да се променя на място: низовете и кортежите са неизменяеми. Създайте нова стойност.']
];

// The last traceback line, the line number in the learner's code and a hint
export function describeError(traceback: unknown): { message: string; line: number; hint: string } {
  const rows = String(traceback).trim().split('\n');
  const message = rows[rows.length - 1] || 'Грешка';
  const places = [...String(traceback).matchAll(/File "<exec>", line (\d+)/g)];
  const name = message.split(':')[0].trim();
  const precise = MESSAGE_HINTS.find(([pattern]) => pattern.test(message));
  return { message, line: places.length ? Number(places[places.length - 1][1]) : 0, hint: precise ? precise[1] : HINTS[name] || '' };
}

let worker: Worker | null = null;
let ready = false;
let active: ActiveRequest | null = null;
let nextId = 0;

function spawn() {
  worker = new Worker(new URL('./python-worker.js', import.meta.url), { type: 'module' });
  ready = false;
  worker.onmessage = event => active?.receive(event.data || {});
  worker.onerror = () => active?.finish('load-error', { restart: false });
}

function discard() {
  worker?.terminate();
  worker = null;
  ready = false;
}

export const stop = () => active?.finish('stopped', { restart: true });

// Resolves with { status, stdout, stderr, error, images }; status is ok, error, stopped, timeout, load-timeout, load-error or busy.
// images are base64 PNG figures drawn with Matplotlib.
export function run(
  code: unknown,
  stdin: unknown[] = [],
  onEvent: (message: WorkerMessage) => void = () => {},
  files: Record<string, unknown> = {}
): Promise<RunResult> {
  if (active) return Promise.resolve({ status: 'busy', stdout: '', stderr: '', error: '' });
  if (!ready && navigator.onLine === false) return Promise.resolve({ status: 'load-error', stdout: '', stderr: '', error: '' });
  if (!worker) spawn();

  return new Promise<RunResult>(resolve => {
    const id = ++nextId;
    const result = { stdout: '', stderr: '', error: '', images: [] as string[] };
    let timer = setTimeout(() => request.finish('load-timeout', { restart: false }), LOAD_LIMIT_MS);
    const request: ActiveRequest = {
      receive(message) {
        // replies to an earlier request are ignored
        if (message.id !== id) return;
        if (message.type === 'packages') {
          clearTimeout(timer);
          timer = setTimeout(() => request.finish('load-timeout', { restart: false }), PACKAGE_LIMIT_MS);
        }
        if (message.type === 'image') result.images.push(message.data!);
        if (message.type === 'running') {
          ready = true;
          clearTimeout(timer);
          timer = setTimeout(() => request.finish('timeout', { restart: true }), RUN_LIMIT_MS);
        }
        if (message.type === 'output') result[message.stream === 'stderr' ? 'stderr' : 'stdout'] += message.text;
        if (message.type === 'load-error') { request.finish('load-error', { restart: false }); return; }
        if (message.type === 'done') {
          result.error = message.error || '';
          onEvent(message);
          request.finish(result.error ? 'error' : 'ok');
          return;
        }
        onEvent(message);
      },
      finish(status, options) {
        if (active !== request) return;
        clearTimeout(timer);
        active = null;
        if (options) {
          // a stopped or stuck program can only be ended together with its worker
          discard();
          if (options.restart) { spawn(); worker!.postMessage({ type: 'load' }); }
        }
        resolve({ status, ...result });
      }
    };
    active = request;
    const starter = Object.fromEntries(Object.entries(files || {}).map(([name, content]) => [name, String(content)]));
    worker!.postMessage({ id, type: 'run', code: String(code), stdin: stdin.map(String), files: starter });
  });
}
