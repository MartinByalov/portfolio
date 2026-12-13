// Section 2 interactive activity: Line-by-line Python Interpreter Stepper & RAM Variable Inspector
// comparing bigger(a, b) with print() vs bigger2(a, b) with return, plus a 3-test verification challenge.

import {
  ReturnChallengeResult,
  ReturnQuizChoice,
  TRACE_PROGRAMS,
  esc,
  evaluateReturnChallenge
} from './l44-logic.js';

export function render(comp: ComponentData): string {
  const title = comp.title || 'Проследяване на функция ред по ред: print() срещу return';
  const lead =
    comp.lead ||
    'Изпълнете двете функции стъпка по стъпка и наблюдавайте какво се записва в променливата x в RAM паметта, след което поправете bigger2(a, b).';

  return `
    <div class="il-card l44-trace-card" id="${esc(comp.id)}">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l44-trace-host"></div>
    </div>
  `;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l44-trace-host') as HTMLElement | null;
  if (!host) return;

  // tabIdx: 0 = bigger(a, b) with print(), 1 = bigger2(a, b) with return, 2 = fix challenge
  let tabIdx = 0;
  const stepPositions: [number, number] = [0, 0];
  const completedTabs = new Set<number>();

  let quizChoice: ReturnQuizChoice = {
    branchIf: 'print_a',
    branchElse: 'print_b'
  };
  let challengeResult: ReturnChallengeResult | null = null;

  function renderTraceStage(progIdx: number): string {
    const prog = TRACE_PROGRAMS[progIdx];
    const frameIdx = stepPositions[progIdx];
    const frame = prog.frames[frameIdx];
    const isLastFrame = frameIdx === prog.frames.length - 1;

    const linesHtml = prog.codeLines
      .map((line, i) => {
        const ln = i + 1;
        const isActive = frame.lineNum === ln;
        return `
          <div class="l44-trace-line${isActive ? ' is-current' : ''}">
            <span class="l44-trace-ptr" aria-hidden="true">${isActive ? '▶' : ''}</span>
            <span class="l44-ln">${ln}</span>
            <code class="l44-trace-code">${esc(line || ' ')}</code>
          </div>
        `;
      })
      .join('');

    const isNoneWarn = frame.varX === 'None' || frame.returnVal === 'None' || frame.returnVal === 'няма return';

    return `
      <div class="l44-trace-grid">
        <div class="l44-trace-codebox">
          <div class="l44-sub-head">
            <span><i class="fab fa-python"></i> Изпълнение в интерпретатора</span>
            <span class="l44-sub-meta">Стъпка ${frameIdx + 1} от ${prog.frames.length}</span>
          </div>
          <div class="l44-trace-lines">
            ${linesHtml}
          </div>
          <div class="l44-trace-controls">
            <button type="button" class="pc-btn primary" data-trace-act="step">
              ${isLastFrame ? 'Завърши проследяването' : 'Изпълни следващ ред (Step)'}
            </button>
            <button type="button" class="pc-btn" data-trace-act="restart">Отначало</button>
          </div>
        </div>

        <div class="l44-trace-membox">
          <div class="l44-sub-head">
            <span><i class="fas fa-memory"></i> Променливи в оперативната памет (RAM)</span>
            <span class="l44-sub-meta">Текущ кадър</span>
          </div>
          <div class="l44-ram-table" role="table" aria-label="Таблица на променливите в паметта">
            <div class="l44-ram-row" role="row">
              <span class="l44-ram-k" role="cell">Параметър <code>a</code></span>
              <strong class="l44-ram-v" role="cell">${esc(frame.varA)}</strong>
            </div>
            <div class="l44-ram-row" role="row">
              <span class="l44-ram-k" role="cell">Параметър <code>b</code></span>
              <strong class="l44-ram-v" role="cell">${esc(frame.varB)}</strong>
            </div>
            <div class="l44-ram-row${isNoneWarn ? ' is-warn' : frame.returnVal !== '-' ? ' is-ok' : ''}" role="row">
              <span class="l44-ram-k" role="cell">Върната стойност (<code>return</code>)</span>
              <strong class="l44-ram-v" role="cell">${esc(frame.returnVal)}</strong>
            </div>
            <div class="l44-ram-row${frame.varX === 'None' ? ' is-bad' : frame.varX === '12' ? ' is-ok' : ''}" role="row">
              <span class="l44-ram-k" role="cell">Променлива <code>x</code> в паметта</span>
              <strong class="l44-ram-v" role="cell">${esc(frame.varX)}</strong>
            </div>
          </div>

          <div class="l44-console-mini">
            <div class="l44-console-label">Изход на екрана (Конзола):</div>
            <pre class="l44-console-pre">${esc(frame.consoleOut || '(още няма отпечатан текст)')}</pre>
          </div>
        </div>
      </div>

      <div class="pil-feedback ${isLastFrame ? (progIdx === 0 ? 'warn' : 'ok') : 'info'}" role="status" aria-live="polite">
        <strong>Ред ${frame.lineNum}:</strong> ${esc(frame.explanation)}
      </div>
    `;
  }

  function renderChallengeStage(): string {
    const casesHtml = challengeResult
      ? `
        <div class="l44-test-matrix" role="region" aria-label="Резултати от тестовете">
          ${challengeResult.cases
            .map(
              c => `
            <div class="l44-test-item ${c.passed ? 'is-pass' : 'is-fail'}">
              <span class="l44-test-ico" aria-hidden="true"><i class="fas ${c.passed ? 'fa-check' : 'fa-xmark'}"></i></span>
              <div class="l44-test-meta">
                <strong><code>x = ${esc(c.call)}</code></strong>
                <small>Очаквано в x: <b>${esc(c.expected)}</b> · Получено: <b>${esc(c.actual)}</b></small>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="pil-feedback ${challengeResult.allPassed ? 'ok' : 'bad'}" role="status" aria-live="polite">
          ${esc(challengeResult.feedback)}
        </div>
      `
      : '';

    return `
      <div class="l44-challenge-box">
        <div class="l44-sub-head">
          <span><i class="fas fa-wrench"></i> Поправете функцията bigger2(a, b), така че да връща по-голямото число чрез return</span>
          <span class="l44-sub-meta">Да си припомним (стр. 11)</span>
        </div>

        <div class="l44-code-sheet">
          <div class="l44-code-line">
            <span class="l44-ln">1</span>
            <code class="l44-lc l44-mono-preview">def bigger2(a, b):</code>
          </div>
          <div class="l44-code-line">
            <span class="l44-ln">2</span>
            <code class="l44-lc l44-mono-preview">    if a &gt; b:</code>
          </div>
          <div class="l44-code-line">
            <span class="l44-ln">3</span>
            <div class="l44-lc">
              <span class="l44-indent">        </span>
              <select class="l44-code-select" data-ret-select="if" aria-label="Избери команда за if a > b">
                <option value="print_a" ${quizChoice.branchIf === 'print_a' ? 'selected' : ''}>print(a, 'е по-голямо')</option>
                <option value="return_a" ${quizChoice.branchIf === 'return_a' ? 'selected' : ''}>return a</option>
                <option value="return_b" ${quizChoice.branchIf === 'return_b' ? 'selected' : ''}>return b</option>
              </select>
            </div>
          </div>
          <div class="l44-code-line">
            <span class="l44-ln">4</span>
            <div class="l44-lc">
              <span class="l44-indent">    </span>
              <select class="l44-code-select" data-ret-select="else" aria-label="Избери команда при a <= b">
                <option value="print_b" ${quizChoice.branchElse === 'print_b' ? 'selected' : ''}>print(b, 'е по-голямо')</option>
                <option value="return_b" ${quizChoice.branchElse === 'return_b' ? 'selected' : ''}>return b</option>
                <option value="return_none" ${quizChoice.branchElse === 'return_none' ? 'selected' : ''}>return None</option>
              </select>
            </div>
          </div>
          <div class="l44-code-line">
            <span class="l44-ln">5</span>
            <code class="l44-lc l44-mono-preview">x = bigger2(32, 45)</code>
          </div>
        </div>

        <div class="l31-actions">
          <button type="button" class="pc-btn primary" data-trace-act="test-challenge">Провери с 3 теста</button>
          <button type="button" class="pc-btn" data-trace-act="reset-challenge">Нов опит</button>
        </div>

        ${casesHtml}
      </div>
    `;
  }

  function draw(): void {
    const tabLabels = [
      '1. bigger(a, b) с print()',
      '2. bigger2(a, b) с return',
      '3. Поправи bigger2(a, b)'
    ];

    const tabsHtml = tabLabels
      .map((label, idx) => {
        const on = idx === tabIdx;
        const done = completedTabs.has(idx);
        return `
          <button
            type="button"
            class="l44-tab${on ? ' on' : ''}${done ? ' is-done' : ''}"
            data-trace-tab="${idx}"
            aria-pressed="${on ? 'true' : 'false'}"
          >
            <span class="l44-tab-dot" aria-hidden="true">${done ? '<i class="fas fa-check"></i>' : idx + 1}</span>
            <span>${esc(label.replace(/^\d+\.\s*/, ''))}</span>
          </button>
        `;
      })
      .join('');

    host!.innerHTML = `
      <div class="l44-head-row">
        <div class="l44-tabs" role="tablist" aria-label="Режими за проследяване на функция">${tabsHtml}</div>
        <span class="l44-score">Резултат ${completedTabs.size} от 3</span>
      </div>

      ${tabIdx < 2 ? renderTraceStage(tabIdx) : renderChallengeStage()}
    `;
  }

  host.addEventListener('click', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const tabBtn = target.closest('[data-trace-tab]') as HTMLElement | null;
    if (tabBtn) {
      tabIdx = Number(tabBtn.dataset.traceTab) || 0;
      draw();
      return;
    }

    const actBtn = target.closest('[data-trace-act]') as HTMLElement | null;
    if (!actBtn) return;
    const act = actBtn.dataset.traceAct;

    if (act === 'step' && tabIdx < 2) {
      const prog = TRACE_PROGRAMS[tabIdx];
      if (stepPositions[tabIdx] < prog.frames.length - 1) {
        stepPositions[tabIdx]++;
        if (stepPositions[tabIdx] === prog.frames.length - 1) {
          completedTabs.add(tabIdx);
        }
      } else {
        completedTabs.add(tabIdx);
        // Auto-advance to next tab if not yet visited
        if (tabIdx < 2) {
          tabIdx = tabIdx + 1;
        }
      }
      draw();
    } else if (act === 'restart' && tabIdx < 2) {
      stepPositions[tabIdx] = 0;
      draw();
    } else if (act === 'test-challenge') {
      challengeResult = evaluateReturnChallenge(quizChoice);
      if (challengeResult.allPassed) {
        completedTabs.add(2);
      }
      draw();
    } else if (act === 'reset-challenge') {
      quizChoice = { branchIf: 'print_a', branchElse: 'print_b' };
      challengeResult = null;
      completedTabs.delete(2);
      draw();
    }
  });

  host.addEventListener('change', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    if (target.matches('[data-ret-select="if"]')) {
      quizChoice.branchIf = (target as HTMLSelectElement).value as ReturnQuizChoice['branchIf'];
      challengeResult = null;
      draw();
    } else if (target.matches('[data-ret-select="else"]')) {
      quizChoice.branchElse = (target as HTMLSelectElement).value as ReturnQuizChoice['branchElse'];
      challengeResult = null;
      draw();
    }
  });

  draw();
}
