// Multiple choice quiz component

export function render(comp: ComponentData) {
  const questions = (comp.questions || []).map((q: any, qi: any) => {
    const options = q.options.map((opt: any, oi: any) => `
      <label>
        <input type="radio" name="${comp.id}-q${qi}" value="${oi}">
        ${opt}
      </label>
    `).join('');

    return `
      <div class="quiz-question" data-correct="${q.correctIndex}">
        <p class="quiz-question-text"><span class="matching-num">${qi + 1}</span><span>${String(q.question).replace(/^\s*\d+\.\s*/, '')}</span></p>
        <div class="quiz-options">${options}</div>
      </div>
    `;
  }).join('');

  return `
    <section class="component quiz quiz-task" id="${comp.id || ''}">
      ${(comp.heading || comp.title) ? `<header class="quiz-task-header"><h3>${comp.heading || comp.title}</h3></header>` : ''}
      <form class="quiz-form">
        ${questions}
        <div class="quiz-actions">
          <button type="button" class="btn-activity quiz-submit">Провери</button>
          <button type="button" class="btn-activity quiz-reset" style="display:none;">Нов опит</button>
        </div>
        <div class="quiz-result" style="display:none;"></div>
      </form>
    </section>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root) return;

  const form = root.querySelector<HTMLFormElement>('.quiz-form')!;
  const submitBtn = root.querySelector<HTMLElement>('.quiz-submit')!;
  const resetBtn = root.querySelector<HTMLElement>('.quiz-reset')!;
  const resultBox = root.querySelector<HTMLElement>('.quiz-result')!;
  const questions = form.querySelectorAll<HTMLElement>('.quiz-question');

  submitBtn.addEventListener('click', () => {
    const formData = new FormData(form);
    let answered = 0;
    questions.forEach(q => {
      const name = q.querySelector('input')!.name;
      if (formData.has(name)) answered++;
    });

    if (answered < questions.length) {
      showResult('Моля, отговорете на всички въпроси преди проверка!', 'error');
      return;
    }

    let score = 0;
    questions.forEach(q => {
      const correct = q.dataset.correct;
      const name = q.querySelector('input')!.name;
      const userChoice = formData.get(name);

      q.querySelectorAll('label').forEach(label => {
        const input = label.querySelector('input')!;
        label.classList.remove('correct', 'incorrect');
        if (input.value === correct) label.classList.add('correct');
        if (input.checked && input.value !== correct) label.classList.add('incorrect');
        input.disabled = true;
      });

      if (userChoice === correct) score++;
    });

    showResult(`Резултат ${score} от ${questions.length}`, 'info');
    submitBtn.style.display = 'none';
    resetBtn.style.display = 'inline-block';
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    questions.forEach(q => {
      q.querySelectorAll('label').forEach(label => {
        label.classList.remove('correct', 'incorrect');
        label.querySelector('input')!.disabled = false;
      });
    });
    resultBox.style.display = 'none';
    submitBtn.style.display = 'inline-block';
    resetBtn.style.display = 'none';
  });

  function showResult(text: string, type: any) {
    resultBox.textContent = text;
    resultBox.style.display = 'block';
    resultBox.className = `quiz-result quiz-result-${type}`;
  }
}
