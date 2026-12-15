(() => {
  const cards = document.querySelectorAll<HTMLElement>('.memory-card');

  let hasFlippedCard = false;
  let lockBoard = false;
  let firstCard: HTMLElement | null = null;
  let secondCard: HTMLElement | null = null;

  function refresh(): void {
    location.reload();
  }

  function resetBoard(): void {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
  }

  function disableCards(): void {
    firstCard?.removeEventListener('click', flipCard);
    secondCard?.removeEventListener('click', flipCard);
    resetBoard();
  }

  function unflipCards(): void {
    lockBoard = true;
    setTimeout(() => {
      firstCard?.classList.remove('flip');
      secondCard?.classList.remove('flip');
      resetBoard();
    }, 1500);
  }

  function checkForMatch(): void {
    const isMatch = firstCard?.dataset.framework === secondCard?.dataset.framework;
    if (isMatch) disableCards();
    else unflipCards();
  }

  function flipCard(this: HTMLElement): void {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flip');

    if (!hasFlippedCard) {
      hasFlippedCard = true;
      firstCard = this;
      return;
    }

    secondCard = this;
    checkForMatch();
  }

  (function shuffle(): void {
    cards.forEach((card) => {
      const randomPos = Math.floor(Math.random() * 12);
      card.style.order = String(randomPos);
    });
  })();

  cards.forEach((card) => card.addEventListener('click', flipCard));
  (window as any).refresh = refresh;
})();
