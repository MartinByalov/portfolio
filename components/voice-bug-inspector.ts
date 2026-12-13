// Section 4 interactive activity: Numbered Python Code Bug Inspector for Task 6.
// Students inspect 3 broken student scripts that refactor console programs to use say(text, language),
// click the exact faulty line in the numbered code window, and choose the correct Python fix card.

import { VOICE_BUG_CASES, esc } from './l44-logic.js';

function speakBugFixedOutput(text: string, lang: 'bg' | 'en'): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'bg' ? 'bg-BG' : 'en-US';
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors in headless environments
  }
}

export function render(comp: ComponentData): string {
  const title = comp.title || 'Откриване на грешки при преобразуване на програми с функцията say()';
  const lead =
    comp.lead ||
    'Щракнете върху грешния ред директно в програмния прозорец, след което изберете правилната корекция и тествайте гласовия изход.';

  return `
    <div class="il-card l44-bug-card" id="${esc(comp.id)}">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l44-bug-host"></div>
    </div>
  `;
}

interface CaseProgress {
  selectedLine: number | null;
  selectedFixId: string | null;
  checked: boolean;
  solved: boolean;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l44-bug-host') as HTMLElement | null;
  if (!host) return;

  let activeIdx = 0;
  const progress: CaseProgress[] = VOICE_BUG_CASES.map(() => ({
    selectedLine: null,
    selectedFixId: null,
    checked: false,
    solved: false
  }));

  function draw(): void {
    const bugCase = VOICE_BUG_CASES[activeIdx];
    const p = progress[activeIdx];
    const solvedCount = progress.filter(x => x.solved).length;
    const lineFound = p.selectedLine === bugCase.buggyLineNumber;

    const tabsHtml = VOICE_BUG_CASES.map((c, idx) => {
      const on = idx === activeIdx;
      const done = progress[idx].solved;
      return `
        <button
          type="button"
          class="l44-tab${on ? ' on' : ''}${done ? ' is-done' : ''}"
          data-btab="${idx}"
          aria-pressed="${on ? 'true' : 'false'}"
        >
          <span class="l44-tab-dot" aria-hidden="true">${done ? '<i class="fas fa-check"></i>' : idx + 1}</span>
          <span>${esc(c.tabTitle.replace(/^\d+\.\s*/, ''))}</span>
        </button>
      `;
    }).join('');

    const codeLinesHtml = bugCase.codeLines
      .map((line, i) => {
        const ln = i + 1;
        const isPicked = p.selectedLine === ln;
        const isBugLine = ln === bugCase.buggyLineNumber;
        let rowCls = 'l44-bug-line';

        if (p.solved && isBugLine) {
          rowCls += ' is-fixed';
        } else if (isPicked) {
          rowCls += isBugLine ? ' is-target-found' : ' is-wrong-line';
        }

        const displayCode = p.solved && isBugLine ? bugCase.fixedLineCode : line;

        return `
          <button
            type="button"
            class="${rowCls}"
            data-bline="${ln}"
            aria-pressed="${isPicked ? 'true' : 'false'}"
          >
            <span class="l44-ln">${ln}</span>
            <code class="l44-bug-code">${esc(displayCode || ' ')}</code>
            <span class="l44-bug-tag">
              ${
                p.solved && isBugLine
                  ? '<i class="fas fa-check"></i> Коригиран ред'
                  : isPicked
                    ? isBugLine
                      ? '<i class="fas fa-crosshairs"></i> Открит грешен ред'
                      : 'Този ред е валиден'
                    : 'Щракни за инспекция'
              }
            </span>
          </button>
        `;
      })
      .join('');

    const fixCardsHtml = bugCase.fixOptions
      .map(opt => {
        const isSel = p.selectedFixId === opt.id;
        let cls = 'l44-diag-card';
        if (isSel) cls += ' is-selected';
        if (p.checked && isSel) {
          cls += opt.isCorrect ? ' is-right' : ' is-wrong';
        }

        return `
          <button
            type="button"
            class="${cls}"
            data-bfix="${esc(opt.id)}"
            aria-pressed="${isSel ? 'true' : 'false'}"
          >
            <span class="l44-diag-ico" aria-hidden="true">
              <i class="fas ${p.checked && isSel ? (opt.isCorrect ? 'fa-check' : 'fa-xmark') : 'fa-code'}"></i>
            </span>
            <code class="l44-fix-code">${esc(opt.code)}</code>
            <small>${lineFound ? `Корекция за ред ${bugCase.buggyLineNumber}` : 'Вариант за корекция'}</small>
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (p.selectedLine !== null && !lineFound && !p.checked) {
      feedbackHtml = `
        <div class="pil-feedback warn" role="status" aria-live="polite">
          <strong>Ред ${p.selectedLine} е синтактично и логически правилен.</strong> Погледнете съобщението за грешка в конзолата и щракнете върху реда, който прекъсва гласовото изпълнение.
        </div>
      `;
    } else if (p.checked) {
      const chosenFix = bugCase.fixOptions.find(f => f.id === p.selectedFixId);
      if (p.solved && chosenFix) {
        feedbackHtml = `
          <div class="pil-feedback ok" role="status" aria-live="polite">
            <strong>Програмата е поправена!</strong> ${esc(chosenFix.explanation)} Изход от <code>say()</code>: „${esc(bugCase.spokenOutput)}“
          </div>
        `;
      } else if (!lineFound) {
        feedbackHtml = `
          <div class="pil-feedback bad" role="status" aria-live="polite">
            <strong>Първо маркирайте точния грешен ред в кода горе</strong> (проверете номера на реда в диагностичното съобщение).
          </div>
        `;
      } else if (chosenFix) {
        feedbackHtml = `
          <div class="pil-feedback bad" role="status" aria-live="polite">
            <strong>Неточна корекция:</strong> ${esc(chosenFix.explanation)}
          </div>
        `;
      }
    }

    host!.innerHTML = `
      <div class="l44-head-row">
        <div class="l44-tabs" role="tablist" aria-label="Ученически програми по Задача 6">${tabsHtml}</div>
        <span class="l44-score">Резултат ${solvedCount} от ${VOICE_BUG_CASES.length}</span>
      </div>

      <div class="l44-fc-window">
        <div class="os-window-titlebar">
          <span><i class="fab fa-python"></i> ${esc(bugCase.studentGoal)}</span>
          <span class="l44-win-tag">Стъпка 1: Щракнете върху грешния ред</span>
        </div>
        <div class="l44-bug-editor" role="group" aria-label="Редове на програмата">
          ${codeLinesHtml}
        </div>
        <div class="l44-traceback-bar ${p.solved ? 'is-resolved' : ''}">
          <span class="l44-tb-label">
            <i class="fas ${p.solved ? 'fa-volume-high' : 'fa-triangle-exclamation'}"></i>
            ${p.solved ? 'Гласов синтез gTTS + pygame.mixer:' : 'Диагностично съобщение от интерпретатора:'}
          </span>
          <pre class="l44-tb-pre">${esc(p.solved ? `[Говорител]: "${bugCase.spokenOutput}"` : bugCase.traceback)}</pre>
        </div>
      </div>

      <div class="l44-fix-section">
        <p class="l44-fix-head">Стъпка 2: Изберете правилния Python ред, който да замени маркирания грешен ред:</p>
        <div class="l44-diag-grid">
          ${fixCardsHtml}
        </div>
      </div>

      <div class="l31-actions">
        <button
          type="button"
          class="pc-btn primary"
          data-bact="apply"
          ${p.selectedLine !== null && p.selectedFixId !== null ? '' : 'disabled'}
        >Приложи корекцията и тествай</button>
        ${
          p.solved
            ? '<button type="button" class="pc-btn" data-bact="speak"><i class="fas fa-volume-high"></i> Чуй гласовия изход</button>'
            : ''
        }
        <button type="button" class="pc-btn" data-bact="reset">Нов опит</button>
      </div>

      ${feedbackHtml}
    `;
  }

  host.addEventListener('click', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const tabBtn = target.closest('[data-btab]') as HTMLElement | null;
    if (tabBtn) {
      activeIdx = Number(tabBtn.dataset.btab) || 0;
      draw();
      return;
    }

    const p = progress[activeIdx];
    const bugCase = VOICE_BUG_CASES[activeIdx];

    const lineBtn = target.closest('[data-bline]') as HTMLElement | null;
    if (lineBtn) {
      p.selectedLine = Number(lineBtn.dataset.bline);
      p.checked = false;
      draw();
      return;
    }

    const fixBtn = target.closest('[data-bfix]') as HTMLElement | null;
    if (fixBtn) {
      p.selectedFixId = fixBtn.dataset.bfix || null;
      p.checked = false;
      draw();
      return;
    }

    const actBtn = target.closest('[data-bact]') as HTMLElement | null;
    if (!actBtn) return;
    const act = actBtn.dataset.bact;

    if (act === 'apply') {
      p.checked = true;
      const lineOk = p.selectedLine === bugCase.buggyLineNumber;
      const chosenFix = bugCase.fixOptions.find(f => f.id === p.selectedFixId);
      const fixOk = !!(chosenFix && chosenFix.isCorrect);
      p.solved = lineOk && fixOk;
      if (p.solved) {
        speakBugFixedOutput(bugCase.spokenOutput, bugCase.spokenLang);
      }
      draw();
    } else if (act === 'speak') {
      speakBugFixedOutput(bugCase.spokenOutput, bugCase.spokenLang);
    } else if (act === 'reset') {
      progress[activeIdx] = {
        selectedLine: null,
        selectedFixId: null,
        checked: false,
        solved: false
      };
      draw();
    }
  });

  draw();
}
