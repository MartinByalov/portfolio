// Section 4 interactive lab: Visual Folder Inspector with proportional size bars
// and symmetrical 3-column visual diagnosis cards.

import {
  FileVisualKind,
  FolderEntry,
  STUDENT_SUBMISSIONS,
  StudentSubmission,
  esc
} from './l35-logic.js';

type InspectView = 'files' | 'archive' | 'system';

const KIND_ICON: Record<FileVisualKind, string> = {
  exe: 'fa-gear',
  img: 'fa-image',
  archive: 'fa-file-zipper',
  iso: 'fa-compact-disc',
  doc: 'fa-file-word',
  lnk: 'fa-arrow-up-right-from-square'
};

export function render(comp: ComponentData): string {
  const title = comp.title || 'Проверка на три ученически папки преди предаване';
  const lead = comp.lead || 'Сравнете файловете, размерите, съдържанието на архива и системата за всеки ученик и изберете правилната диагноза.';

  return `
    <div class="il-card l35-fc-card" id="${esc(comp.id)}">
      <h3 class="lb-viz-title lb-viz-pill">${esc(title)}</h3>
      <p class="pil-desc l35-lead">${esc(lead)}</p>
      <div class="l35-fc-host"></div>
    </div>
  `;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l35-fc-host') as HTMLElement | null;
  if (!host) return;

  let activeIdx = 0;
  const viewBySub: Record<string, InspectView> = {};
  const pickedBySub: Record<string, string | null> = {};
  const checkedBySub: Record<string, boolean> = {};
  const solved = new Set<string>();

  for (const s of STUDENT_SUBMISSIONS) {
    viewBySub[s.id] = 'files';
    pickedBySub[s.id] = null;
    checkedBySub[s.id] = false;
  }

  function renderFileRows(entries: FolderEntry[], revealClues: boolean): string {
    return `
      <div class="l35-exp-list">
        ${entries.map(f => {
          const clueCls = revealClues && f.suspect ? ' is-clue' : '';
          return `
            <div class="l35-exp-row${clueCls}">
              <span class="l35-exp-ico kind-${esc(f.kind)}" aria-hidden="true">
                <i class="fas ${KIND_ICON[f.kind]}"></i>
              </span>
              <div class="l35-exp-name">
                <strong>${esc(f.name)}</strong>
                <small>${esc(f.type)}</small>
              </div>
              <div class="l35-size-viz" aria-hidden="true">
                <span class="l35-size-fill kind-${esc(f.kind)}" style="width: ${f.sizePct}%"></span>
              </div>
              <span class="l35-exp-size">${esc(f.size)}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderInspectorBody(sub: StudentSubmission, view: InspectView, revealClues: boolean): string {
    if (view === 'files') {
      return renderFileRows(sub.files, revealClues);
    }

    if (view === 'archive') {
      return `
        <p class="l35-fc-arch-head">Архив: <strong>${esc(sub.archiveName)}</strong></p>
        ${renderFileRows(sub.archiveEntries, revealClues)}
      `;
    }

    return `
      <div class="l35-sys-grid">
        ${sub.systemNotes.map(n => `
          <div class="l35-sys-card${revealClues && n.alert ? ' is-clue' : ''}">
            <span class="l35-sys-ico" aria-hidden="true"><i class="fas ${esc(n.icon)}"></i></span>
            <div>
              <strong>${esc(n.label)}</strong>
              <p>${esc(n.value)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function draw(): void {
    const sub = STUDENT_SUBMISSIONS[activeIdx];
    const view = viewBySub[sub.id];
    const picked = pickedBySub[sub.id];
    const isChecked = checkedBySub[sub.id];
    const chosenOpt = sub.options.find(o => o.id === picked) || null;
    const isCorrect = Boolean(isChecked && chosenOpt && chosenOpt.id === sub.correctOptionId);

    const tabsHtml = STUDENT_SUBMISSIONS.map((item, idx) => {
      const on = idx === activeIdx;
      const done = solved.has(item.id);
      return `
        <button
          type="button"
          class="l35-tab${on ? ' on' : ''}${done ? ' is-done' : ''}"
          data-subtab="${idx}"
          aria-pressed="${on ? 'true' : 'false'}"
        >
          <span class="l35-tab-dot" aria-hidden="true">${done ? '<i class="fas fa-check"></i>' : idx + 1}</span>
          <span>${esc(item.tab)}</span>
        </button>
      `;
    }).join('');

    const viewTabs: { id: InspectView; label: string; icon: string }[] = [
      { id: 'files', label: 'Файлове в папката', icon: 'fa-folder-open' },
      { id: 'archive', label: 'Вътре в архива', icon: 'fa-file-zipper' },
      { id: 'system', label: 'Система и програми', icon: 'fa-computer' }
    ];

    let feedbackHtml = '';
    if (isChecked) {
      if (!chosenOpt) {
        feedbackHtml = '<div class="pil-feedback bad" role="status" aria-live="polite">Изберете една от трите карти с диагноза, преди да проверите.</div>';
      } else if (isCorrect) {
        feedbackHtml = `<div class="pil-feedback ok" role="status" aria-live="polite"><strong>Вярно!</strong> ${esc(chosenOpt.feedback)}</div>`;
      } else {
        feedbackHtml = `<div class="pil-feedback bad" role="status" aria-live="polite"><strong>Не е точно така.</strong> ${esc(chosenOpt.feedback)}</div>`;
      }
    }

    host!.innerHTML = `
      <div class="l35-head-row">
        <div class="l35-tabs" role="tablist" aria-label="Ученически папки">${tabsHtml}</div>
        <span class="l35-score">Резултат ${solved.size} от ${STUDENT_SUBMISSIONS.length}</span>
      </div>

      <div class="l35-fc-window">
        <div class="os-window-titlebar">
          <span><i class="fas fa-folder"></i> ${esc(sub.studentName)}</span>
          <span class="l35-win-tag">${esc(sub.variantLabel)}</span>
        </div>

        <div class="l35-view-bar" role="tablist" aria-label="Изглед за проверка">
          ${viewTabs.map(t => `
            <button
              type="button"
              class="l35-view-tab${view === t.id ? ' on' : ''}"
              data-view="${t.id}"
              aria-pressed="${view === t.id ? 'true' : 'false'}"
            >
              <i class="fas ${t.icon}" aria-hidden="true"></i> ${esc(t.label)}
            </button>
          `).join('')}
        </div>

        <div class="l35-fc-body">
          ${renderInspectorBody(sub, view, isChecked)}
        </div>
      </div>

      <div class="l35-fc-question">
        <p class="pc-q">${esc(sub.question)}</p>
        <div class="l35-diag-grid">
          ${sub.options.map(opt => {
            const on = picked === opt.id;
            let cls = 'l35-diag-card';
            if (on) cls += ' is-selected';
            if (isChecked && on) cls += opt.id === sub.correctOptionId ? ' is-right' : ' is-wrong';
            return `
              <button
                type="button"
                class="${cls}"
                data-ans="${esc(opt.id)}"
                aria-pressed="${on ? 'true' : 'false'}"
              >
                <span class="l35-diag-ico" aria-hidden="true"><i class="fas ${esc(opt.icon)}"></i></span>
                <strong>${esc(opt.title)}</strong>
                <small>${esc(opt.action)}</small>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="l31-actions">
        <button type="button" class="pc-btn primary" data-fact="check">Провери</button>
        <button type="button" class="pc-btn" data-fact="reset">Нов опит</button>
      </div>

      ${feedbackHtml}
    `;
  }

  host.addEventListener('click', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const subTab = target.closest('[data-subtab]') as HTMLElement | null;
    if (subTab) {
      activeIdx = Number(subTab.dataset.subtab) || 0;
      draw();
      return;
    }

    const viewBtn = target.closest('[data-view]') as HTMLElement | null;
    if (viewBtn) {
      const sub = STUDENT_SUBMISSIONS[activeIdx];
      const v = viewBtn.dataset.view as InspectView | undefined;
      if (v) {
        viewBySub[sub.id] = v;
        draw();
      }
      return;
    }

    const ansBtn = target.closest('[data-ans]') as HTMLElement | null;
    if (ansBtn) {
      const sub = STUDENT_SUBMISSIONS[activeIdx];
      pickedBySub[sub.id] = ansBtn.dataset.ans || null;
      checkedBySub[sub.id] = false;
      draw();
      return;
    }

    const actBtn = target.closest('[data-fact]') as HTMLElement | null;
    if (!actBtn) return;
    const sub = STUDENT_SUBMISSIONS[activeIdx];
    const act = actBtn.dataset.fact;

    if (act === 'check') {
      checkedBySub[sub.id] = true;
      if (pickedBySub[sub.id] === sub.correctOptionId) {
        solved.add(sub.id);
      }
      draw();
    } else if (act === 'reset') {
      pickedBySub[sub.id] = null;
      checkedBySub[sub.id] = false;
      viewBySub[sub.id] = 'files';
      solved.delete(sub.id);
      draw();
    }
  });

  draw();
}
