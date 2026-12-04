// Header playback uses Melodia's artist catalogue and its Jamendo music source.
const CATALOGUE_URL = 'https://www.melodia.lol/assets/artists.json';
const TRACKS_URL = 'https://api.jamendo.com/v3.0/tracks/';
const JAMENDO_CLIENT_ID = 'ac47998d';

let audio: any = null;
let isPlaying = false;
let isLoading = false;
let playPending = false;
let currentTrackTitle = 'Melodia';
let errorMessage = '';
let playlist: any[] = [];
let trackIndex = 0;
let loadingPlaylist: any = null;

function escapeHtml(value: unknown) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char as '&' | '<' | '>' | '"' | "'"]);
}

async function fetchJson(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function loadPlaylist() {
  if (playlist.length) return;
  if (!loadingPlaylist) {
    loadingPlaylist = (async () => {
      const catalogue = await fetchJson(CATALOGUE_URL);
      if (!Array.isArray(catalogue.artists)) throw new Error('Invalid Melodia catalogue');
      const artists = catalogue.artists.filter((row: any) => Array.isArray(row) && Number.isInteger(row[0]) && row[0] > 0 && row[1]);
      // Prefer calm music, and try other artists if a track list is unavailable.
      const calm = artists.filter((row: any) => /lo[ -]?fi|chill|ambient|relax|downtempo/i.test(String(row[7] || '')));
      const candidates = [...new Set([...calm.slice(0, 3), ...artists.slice(0, 3)])];
      for (const artist of candidates) {
        try {
          const query = new URLSearchParams({
            client_id: JAMENDO_CLIENT_ID, format: 'json', artist_id: String(artist[0]),
            order: 'popularity_total', limit: '12', audioformat: 'mp32', include: 'licenses musicinfo'
          });
          const data = await fetchJson(`${TRACKS_URL}?${query}`);
          if (data.headers?.status !== 'success' || !Array.isArray(data.results)) continue;
          const tracks = data.results.filter((track: any) => {
            try {
              const url = new URL(track.audio);
              return track.name && url.protocol === 'https:' && url.hostname.endsWith('.jamendo.com');
            } catch { return false; }
          });
          if (tracks.length) {
            playlist = tracks.map((track: any) => ({ url: track.audio, title: `${artist[1]} - ${track.name}` }));
            return;
          }
        } catch {
          // One unavailable artist should not prevent trying another one.
        }
      }
      throw new Error('No playable Melodia tracks');
    })().finally(() => { loadingPlaylist = null; });
  }
  await loadingPlaylist;
}

function notifyState() {
  updateButtons();
  window.dispatchEvent(new CustomEvent('radio-state-changed', {
    detail: { isPlaying, isLoading, track: currentTrackTitle, error: errorMessage }
  }));
}

function playbackFailed() {
  isPlaying = false;
  isLoading = false;
  playPending = false;
  errorMessage = 'Музиката не е достъпна. Натисни за нов опит (Melodia).';
  notifyState();
}

function ensureAudio() {
  if (audio) return audio;
  audio = new Audio();
  audio.preload = 'none';
  audio.addEventListener('playing', () => {
    isPlaying = true;
    isLoading = false;
    errorMessage = '';
    notifyState();
  });
  audio.addEventListener('pause', () => { isPlaying = false; notifyState(); });
  audio.addEventListener('waiting', () => {
    if (playPending) { isLoading = true; notifyState(); }
  });
  audio.addEventListener('ended', () => {
    isPlaying = false;
    playPending = false;
    trackIndex = (trackIndex + 1) % playlist.length;
    selectTrack();
    void play();
  });
  audio.addEventListener('error', playbackFailed);
  return audio;
}

function selectTrack() {
  const track = playlist[trackIndex];
  currentTrackTitle = track.title;
  audio.src = track.url;
}

export async function play() {
  if (playPending) return;
  playPending = true;
  isLoading = true;
  errorMessage = '';
  notifyState();
  const player = ensureAudio();
  try {
    await loadPlaylist();
    if (!playPending) return;
    if (!player.getAttribute('src') || player.error) selectTrack();
    await player.play();
  } catch (error: any) {
    if (!playPending || error.name === 'AbortError') return;
    playbackFailed();
  }
}

export function pause() {
  playPending = false;
  isLoading = false;
  audio?.pause();
  isPlaying = false;
  notifyState();
}

export function toggle() {
  if (isPlaying || playPending) pause();
  else void play();
}

function buttonTitle() {
  if (errorMessage) return errorMessage;
  if (isLoading) return 'Зареждане (Melodia) - натисни за спиране';
  return isPlaying ? 'Пауза (Melodia)' : 'Пусни музика (Melodia)';
}

function tickerMarkup() {
  const text = escapeHtml(currentTrackTitle);
  return `<div class="radio-ticker-track">
    <span class="radio-ticker-item">${text} &nbsp;•&nbsp; </span>
    <span class="radio-ticker-item">${text} &nbsp;•&nbsp; </span>
  </div>`;
}

export function updateButtons() {
  document.querySelectorAll('.radio-toggle-btn').forEach((btn) => {
    btn.classList.toggle('is-playing', isPlaying);
    btn.setAttribute('title', buttonTitle());
    btn.setAttribute('aria-label', buttonTitle());
    btn.setAttribute('aria-pressed', String(isPlaying));
    btn.setAttribute('aria-busy', String(isLoading));
    const icon = btn.querySelector('.radio-icon i');
    if (icon) icon.className = isLoading ? 'fa-solid fa-spinner fa-spin' : (isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play');
    const marquee = btn.querySelector('.radio-marquee-container');
    if (marquee) marquee.innerHTML = isPlaying ? tickerMarkup() : '';
  });
}

export function renderRadioControl() {
  const title = escapeHtml(buttonTitle());
  return `
    <div class="header-radio-space">
      <button type="button" class="radio-toggle-btn ${isPlaying ? 'is-playing' : ''}" id="radio-toggle-btn" title="${title}" aria-label="${title}" aria-pressed="${isPlaying}" aria-busy="${isLoading}">
        <span class="radio-icon">
          <i class="${isLoading ? 'fa-solid fa-spinner fa-spin' : (isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play')}"></i>
        </span>
        <span class="radio-label-group">
          <span class="radio-marquee-container">${isPlaying ? tickerMarkup() : ''}</span>
          <span class="radio-eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </span>
        </span>
      </button>
    </div>
  `;
}

export function initRadioControl() {
  const btn = document.getElementById('radio-toggle-btn');
  if (btn) btn.onclick = (event) => { event.preventDefault(); toggle(); };
  updateButtons();
}