// About page and portfolio access gate
import { resolveMediaUrl } from '../utils/media.js';

declare global {
  interface Window {
    clipboardData?: DataTransfer;
  }
}

const GATE_STORAGE_KEY = 'portfolio-unlocked';

// SHA-256 hash of case-sensitive 6-char access code for static builds (rotate via scripts/generate-portfolio-hash.ts)
const PORTFOLIO_CODE_HASH = 'b6f8d434a847fb0f0c1a8d9b936b8ca952e224f205a55f4ba9b2c20f88fdc9e7';

const GATE_ATTEMPT_KEY = 'portfolio-gate-attempts';
const GATE_LOCK_KEY = 'portfolio-gate-locked-until';
const GATE_MAX_ATTEMPTS = 5;
const GATE_LOCK_MS = 5 * 60 * 1000;

function getGateAttempts() {
  try {
    return JSON.parse(sessionStorage.getItem(GATE_ATTEMPT_KEY) || '{"count":0}');
  } catch (err) {
    return { count: 0 };
  }
}

function recordFailedAttempt() {
  try {
    const state = getGateAttempts();
    state.count = (state.count || 0) + 1;
    if (state.count >= GATE_MAX_ATTEMPTS) {
      sessionStorage.setItem(GATE_LOCK_KEY, String(Date.now() + GATE_LOCK_MS));
      state.count = 0;
    }
    sessionStorage.setItem(GATE_ATTEMPT_KEY, JSON.stringify(state));
  } catch (err) {}
}

function clearGateAttempts() {
  try {
    sessionStorage.removeItem(GATE_ATTEMPT_KEY);
    sessionStorage.removeItem(GATE_LOCK_KEY);
  } catch (err) {}
}

function gateLockRemainingMs() {
  try {
    const until = Number(sessionStorage.getItem(GATE_LOCK_KEY) || 0);
    const remaining = until - Date.now();
    return remaining > 0 ? remaining : 0;
  } catch (err) {
    return 0;
  }
}

async function hashGateCode(code: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

let pendingGateSuccess: any = null;

function unlockGate() {
  try { sessionStorage.setItem(GATE_STORAGE_KEY, '1'); } catch (err) {}
  clearGateAttempts();
  closeGate();
  const next = pendingGateSuccess;
  pendingGateSuccess = null;
  if (typeof next === 'function') {
    next();
  } else {
    location.hash = '#/portfolio';
  }
}

function showGateError(message: string) {
  const errorEl = document.getElementById('code-gate-error');
  if (errorEl) errorEl.textContent = message;
  const gate = gateOverlay();
  if (gate) {
    gate.classList.remove('shake');
    void gate.offsetWidth;
    gate.classList.add('shake');
  }
}

function resetGateInputs() {
  const digits = document.querySelectorAll<HTMLInputElement>('.code-gate-digit');
  digits.forEach(d => d.value = '');
  digits[0]?.focus();
}

// Public build uses Cloudflare Worker; localhost uses its own endpoint to bypass production CORS
const PORTFOLIO_WORKER_VERIFY_URL = 'https://portfolio.byalov-v-martin.workers.dev/verify';

function isLocalDevelopment() {
  return window.location.hostname === 'localhost'
    || window.location.hostname === '127.0.0.1'
    || window.location.hostname === '::1';
}

function portfolioVerifyUrl() {
  return isLocalDevelopment() ? '/api/portfolio/verify' : PORTFOLIO_WORKER_VERIFY_URL;
}

async function verifyGateCodeRemotely(code: string) {
  const verifyUrl = portfolioVerifyUrl();
  if (!verifyUrl) return 'unavailable';
  try {
    const res = await fetch(verifyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    if (res.status === 429) return 'rate-limited';
    // 403 means wrong code from Worker; non-200 transport/config errors fall back to local hash verification
    if (res.status === 403) return 'rejected';
    if (res.status !== 200) return 'unavailable';
    const data = await res.json().catch(() => ({}));
    return data && data.success ? 'accepted' : 'rejected';
  } catch (err) {
    return 'unavailable';
  }
}

function failGateCode() {
  recordFailedAttempt();
  const attemptsLeft = GATE_MAX_ATTEMPTS - (getGateAttempts().count || 0);
  showGateError(attemptsLeft > 0
    ? `Грешен код. Остават ${attemptsLeft} опита.`
    : 'Грешен код. Достъпът е временно заключен.');
  resetGateInputs();
}

export function isPortfolioUnlocked() {
  try {
    return sessionStorage.getItem(GATE_STORAGE_KEY) === '1';
  } catch (err) {
    return false;
  }
}

export function renderAboutPage() {
  const audioSrc = resolveMediaUrl('about/background_sound.mp3', { isVideo: true });
  const wallpaperUrl = resolveMediaUrl('about/loginWallpaper.webp');
  return `
    <audio id="about-bgMusic" src="${audioSrc}" data-media-src="about/background_sound.mp3" onerror="window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)" autoplay loop preload="auto"></audio>

    <section class="about-hero-wrapper" style="background-image: url('${wallpaperUrl}');">
      <div class="about-hero-overlay"></div>

      <div class="about-hero-container">
        <header class="about-hero-header">
          <h1>Мартин Бялов</h1>
          <div class="about-underline"></div>
        </header>

        <main class="about-hero-content">
          <div class="about-philosophy-text">
            <p>Моята философия като учител се корени в убеждението, че всяко дете притежава уникален потенциал, който трябва да бъде открит и подхранен. Вярвам, че образованието не е просто предаване на факти, а процес на вдъхновяване на любопитство.</p>
            <p>Стремя се да създавам интерактивна учебна среда, където грешките се приемат като възможности за растеж, а технологиите са инструмент за изграждане на критично мислене.</p>
          </div>
          <div class="about-hero-actions">
            <button id="portfolio-gate-btn" class="about-btn-primary" type="button"><i class="fa-solid fa-graduation-cap"></i> ПОРТФОЛИО</button>
          </div>
        </main>

        <footer class="about-hero-footer">
          <div class="about-social-minimal">
            <a href="https://bg.linkedin.com/in/martin-byalov-42615392" target="_blank" rel="noopener"><i class="fab fa-linkedin"></i></a>
            <a href="mailto:byalov.v.martin@gmail.com"><i class="fas fa-envelope"></i></a>
          </div>
          <p>© 2026 Мартин Бялов</p>
        </footer>
      </div>
    </section>
  `;
}

// Portfolio access code gate

function gateOverlay() {
  return document.getElementById('code-gate-overlay');
}

function closeGate() {
  gateOverlay()?.remove();
  document.removeEventListener('keydown', gateKeydown);
}

function gateKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeGate();
  if (e.key === 'Enter') tryGateCode();
}

async function tryGateCode() {
  const digits = document.querySelectorAll<HTMLInputElement>('.code-gate-digit');
  const code = Array.from(digits).map(d => d.value).join('');
  const errorEl = document.getElementById('code-gate-error');
  if (code.length !== 6) {
    if (errorEl) errorEl.textContent = 'Моля въведете всички 6 символа.';
    return;
  }

  // Step 1: try Cloudflare Worker check when configured; Step 2: fall back to local SHA-256 hash
  const lockedMs = gateLockRemainingMs();
  if (lockedMs > 0) {
    const minutes = Math.ceil(lockedMs / 60000);
    showGateError(`Твърде много грешни опити. Опитайте отново след около ${minutes} мин.`);
    resetGateInputs();
    return;
  }

  const remote = await verifyGateCodeRemotely(code);
  if (remote === 'accepted') {
    unlockGate();
    return;
  }
  if (remote === 'rate-limited') {
    showGateError('Твърде много опити към сървъра. Опитайте по-късно.');
    resetGateInputs();
    return;
  }
  if (remote === 'rejected') {
    failGateCode();
    return;
  }

  try {
    const codeHash = await hashGateCode(code);
    if (codeHash === PORTFOLIO_CODE_HASH) {
      unlockGate();
      return;
    }
  } catch (err) {
    showGateError('Възникна грешка при проверката. Опитайте пак.');
    resetGateInputs();
    return;
  }

  failGateCode();
}

export function openPortfolioGate(optionsOrCallback: any = null) {
  const isOpts = optionsOrCallback && typeof optionsOrCallback === 'object' && !(optionsOrCallback instanceof Event);
  const next = typeof optionsOrCallback === 'function'
    ? optionsOrCallback
    : isOpts && typeof optionsOrCallback.onUnlocked === 'function'
      ? optionsOrCallback.onUnlocked
      : null;
  const title = isOpts && typeof optionsOrCallback.title === 'string' && optionsOrCallback.title.trim()
    ? optionsOrCallback.title.trim()
    : 'Защитено портфолио';

  if (isPortfolioUnlocked()) {
    if (next) next();
    else location.hash = '#/portfolio';
    return;
  }
  pendingGateSuccess = next;
  closeGate();
  const overlay = document.createElement('div');
  overlay.id = 'code-gate-overlay';
  overlay.className = 'code-gate-overlay';
  overlay.innerHTML = `
    <div class="code-gate" role="dialog" aria-modal="true" aria-label="Въведи код за достъп">
      <div class="code-gate-icon"><i class="fas fa-lock"></i></div>
      <h3></h3>
      <p>Моля въведете код за достъп</p>
      <div class="code-gate-digits">
        <input type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" class="code-gate-digit" data-index="0">
        <input type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" class="code-gate-digit" data-index="1">
        <input type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" class="code-gate-digit" data-index="2">
        <input type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" class="code-gate-digit" data-index="3">
        <input type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" class="code-gate-digit" data-index="4">
        <input type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" class="code-gate-digit" data-index="5">
      </div>
      <p class="code-gate-error" id="code-gate-error"></p>
      <div class="code-gate-actions">
        <button type="button" class="code-gate-cancel" id="code-gate-cancel">Отказ</button>
        <button type="button" class="code-gate-ok" id="code-gate-ok">Вход</button>
      </div>
    </div>`;
  overlay.querySelector('h3')!.textContent = title;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('open'));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeGate(); });
  document.getElementById('code-gate-ok')!.addEventListener('click', tryGateCode);
  document.getElementById('code-gate-cancel')!.addEventListener('click', closeGate);
  document.addEventListener('keydown', gateKeydown);
  const digits = overlay.querySelectorAll<HTMLInputElement>('.code-gate-digit');
  digits.forEach((digit, i) => {
    digit.addEventListener('input', () => {
      // Allow letters, digits, and symbols (case-sensitive), stripping only whitespace
      const cleaned = digit.value.replace(/\s/g, '').slice(-1);
      digit.value = cleaned;
      if (digit.value && i < 5) digits[i + 1].focus();
      if (digits[5].value) tryGateCode();
    });
    digit.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !digit.value && i > 0) digits[i - 1].focus();
    });
    // Pasting the whole 6-character code fills all boxes at once.
    digit.addEventListener('paste', (e) => {
      const text = (((e.clipboardData || window.clipboardData || {}) as DataTransfer).getData('text') || '')
        .replace(/\s/g, '');
      if (!text) return;
      e.preventDefault();
      const chars = text.slice(0, 6).split('');
      digits.forEach((d, j) => { d.value = chars[j] || ''; });
      const filled = chars.length >= 6 ? digits[5] : digits[Math.min(chars.length, 5)];
      filled.focus();
      if (chars.length >= 6) tryGateCode();
    });
  });
  setTimeout(() => digits[0]?.focus(), 80);
}

// About page initialization

let aboutAudioCleanup: any = null;

export function initAboutPage() {
  document.getElementById('portfolio-gate-btn')?.addEventListener('click', openPortfolioGate);
}

export function initAboutAudio() {
  if (aboutAudioCleanup) return;
  const audio = document.getElementById('about-bgMusic') as HTMLAudioElement | null;
  if (!audio) return;

  function startMusic() {
    if (audio && audio.paused) audio.play().catch(() => {});
    removeListeners();
  }
  function removeListeners() {
    document.removeEventListener('click', startMusic);
    document.removeEventListener('touchstart', startMusic);
    document.removeEventListener('keydown', startMusic);
  }

  document.addEventListener('click', startMusic);
  document.addEventListener('touchstart', startMusic);
  document.addEventListener('keydown', startMusic);

  aboutAudioCleanup = () => {
    removeListeners();
    closeGate();
    if (audio) { audio.pause(); audio.currentTime = 0; }
    aboutAudioCleanup = null;
  };
}

export function cleanupAboutAudio() {
  if (aboutAudioCleanup) aboutAudioCleanup();
}