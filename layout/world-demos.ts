// The demos of the second part of the post about the secret drop. The pictures are the real artifacts of the project
// (blog/void/vault on media assets). The rules are copied from the project:
// the spawn intervals and the loot window from worker.js, the semantic bridges from server/fusion/resolver.mjs,
// the diminishing returns and the canonical text of a certificate from server/evolution/certificate.mjs.

import { resolveMediaUrl } from '../utils/media.js';

const DATA = 'blog/void/';
const encoder = new TextEncoder();

// ---------- helpers ----------

const hex = (bytes: ArrayBuffer | Uint8Array) => [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, '0')).join('');
const base64 = (bytes: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const randomInteger = (min: any, max: any) => min + (crypto.getRandomValues(new Uint32Array(1))[0] % (max - min + 1));
const query = <E extends Element = HTMLElement>(root: ParentNode, selector: string) => root.querySelector<E>(selector)!;

function setValue(element: HTMLElement, text: string, state: any) {
  element.textContent = text;
  element.classList.remove('wd-ok', 'wd-bad', 'wd-wait');
  if (state) element.classList.add(`wd-${state}`);
}

// ---------- the rules of the project ----------

// How long the artifact waits before it surfaces, by rarity, in minutes (worker.js, SPAWN_INTERVALS). The loot window is 60 seconds.
export const SPAWN_INTERVALS: Record<string, any> = {
  COMMON: [15, 30], UNCOMMON: [25, 45], RARE: [40, 65], EPIC: [60, 90], LEGENDARY: [90, 120], MYTHIC: [120, 180], DIVINE: [360, 480]
};
export const LOOT_WINDOW_SECONDS = 60;

// The bridges between a part of a machine and a part of an animal (server/fusion/resolver.mjs, BRIDGE_RULES).
export const BRIDGE_RULES = [
  { matchA: ['SCREEN', 'MONITOR', 'CRT', 'CAMERA', 'LENS'], matchB: ['EYE', 'CEPHALOPOD', 'OWL', 'OCELLI', 'ANURAN', 'FROG'], source: 'screen', target: 'sensory_surface', relation: 'OPTICAL_TRANSPOSITION', strength: 0.95 },
  { matchA: ['ANTENNA', 'DIAL', 'RADIO', 'TELEGRAPH', 'ROUTER'], matchB: ['FEATHERED_ANTENNAE', 'WHISKERS', 'MOTH', 'INSECTA', 'RODENT', 'SENSORY_APPENDAGE'], source: 'antenna', target: 'sensory_appendage', relation: 'SIGNAL_TRANSDUCTION', strength: 0.92 },
  { matchA: ['SIGNAL', 'VOLTAGE', 'ELECTRIC', 'FREQUENCY'], matchB: ['INSTINCT', 'CROAK', 'VIBRATION', 'ACOUSTIC', 'BEHAVIOR'], source: 'signal', target: 'behavior', relation: 'BEHAVIORAL_RESONANCE', strength: 0.89 },
  { matchA: ['SPOUT', 'VALVE', 'FLUE', 'NOZZLE'], matchB: ['MUZZLE', 'BEAK', 'SIPHON', 'INCISORS', 'RODENT'], source: 'spout', target: 'siphonic_muzzle', relation: 'SIPHONIC_ANATOMY', strength: 0.94 },
  { matchA: ['HANDLE', 'CORD', 'LEVER', 'WIRE'], matchB: ['TAIL', 'VERTEBRATE_TAIL', 'SPINE', 'TENTACLE'], source: 'handle', target: 'vertebral_leverage', relation: 'STRUCTURAL_AXIS', strength: 0.93 },
  { matchA: ['BOILER', 'STEAM', 'PRESSURE', 'FURNACE'], matchB: ['RESPIRATION', 'GILLS', 'DEPTH_TOLERANCE', 'BATOID', 'FISH'], source: 'steam', target: 'respiration', relation: 'THERMAL_METABOLISM', strength: 0.9 },
  { matchA: ['CLOCK', 'METRONOME', 'PENDULUM', 'ESCAPEMENT'], matchB: ['HEARTBEAT', 'GAIT', 'PULSE', 'SNAIL', 'AMPHIBIAN'], source: 'escapement', target: 'rhythmic_pulse', relation: 'CHRONO_HOMEOSTASIS', strength: 0.91 },
  { matchA: ['CHASSIS', 'HOUSING', 'CASE', 'SAFE', 'IRON'], matchB: ['CARAPACE', 'CHITIN', 'SHELL', 'CRUSTACEAN', 'TURTLE'], source: 'housing', target: 'carapace', relation: 'EXOSKELETAL_INTEGRATION', strength: 0.96 }
];

const traitsOf = (creature: any) => new Set([...creature.traits, ...creature.anatomy, creature.chassis, creature.taxon].map(value => String(value).toUpperCase()));

// The same search as findSemanticBridges. The project also resolves the concepts with a dictionary, here the traits of the record are used.
export function findBridges(a: any, b: any) {
  const traitsA = traitsOf(a), traitsB = traitsOf(b);
  const has = (set: any, words: any) => words.some((word: any) => set.has(word) || [...set].some(trait => trait.includes(word)));
  const found = [];
  for (const rule of BRIDGE_RULES) {
    if ((has(traitsA, rule.matchA) && has(traitsB, rule.matchB)) || (has(traitsA, rule.matchB) && has(traitsB, rule.matchA))) {
      found.push({ source: rule.source, target: rule.target, relation: rule.relation, strength: rule.strength, rule: true });
    }
  }
  if (!found.length) {
    const common = [...traitsA].filter(trait => traitsB.has(trait));
    if (common.length) found.push({ source: common[0].toLowerCase(), target: 'shared_morphology', relation: 'HOMOLOGOUS_TRAIT', strength: 0.75, rule: false });
    else found.push({ source: (a.anatomy[0] || 'matrix').toLowerCase(), target: (b.anatomy[0] || 'gestalt').toLowerCase(), relation: 'WEAK_VOID_RESONANCE', strength: 0.58, rule: false });
  }
  return found;
}

// A stat grows slower the closer it is to the cap (server/evolution/certificate.mjs).
export function applyDiminishingDelta(currentValue: any, delta: any, maxCap = 100) {
  const value = Number(currentValue) || 0;
  if (delta <= 0) return Math.max(0, value + delta);
  const room = Math.max(0, maxCap - value);
  const factor = room / maxCap;
  const effective = Math.max(1, Math.round(delta * (0.3 + 0.7 * factor)));
  return Math.min(maxCap, value + effective);
}

// The text that is signed: the keys of the top level in order, without the signature.
export function canonicalizeState(state: any) {
  const sorted: Record<string, any> = {};
  for (const key of Object.keys(state).sort()) if (key !== 'signature') sorted[key] = state[key];
  return JSON.stringify(sorted);
}

// ---------- markup ----------

export function shelfMarkup() {
  return `<div class="wd-strip" data-shelf role="group" aria-label="Артефактите от архива"><div class="wd-strip-track"></div></div>`;
}

export function warpDemoMarkup() {
  const chips = Object.keys(SPAWN_INTERVALS).map((rarity, index) => `<button type="button" class="btn-sandbox secondary wd-chip" data-rarity="${rarity}" aria-pressed="${index === 2}">${rarity}</button>`).join('');
  return `<div class="live-sandbox-block wd-demo" data-warp-demo>
              <div class="sandbox-header"><div class="sandbox-title"><i class="fa-solid fa-hourglass-half"></i> Падане на артефакт (ускорен модел)</div></div>
              <div class="wd-actions" role="group" aria-label="Рядкост">${chips}</div>
              <div class="wd-actions"><button type="button" class="btn-sandbox primary" data-act="run"><i class="fa-solid fa-play"></i> Пусни цикъл</button><button type="button" class="btn-sandbox secondary" data-act="claim" disabled><i class="fa-solid fa-hand"></i> Вземи</button></div>
              <div class="wd-demo-grid">
                <div class="wd-preview"><div class="wd-picture" data-picture><span>?</span><img alt="" data-no-lightbox="true" hidden></div><div class="wd-preview-name" data-name></div></div>
                <ul class="wd-readout">
                  <li><span class="wd-label">Състояние</span><span class="wd-value wd-wait" data-state>IDLE</span></li>
                  <li><span class="wd-label">Часовник на модела</span><span class="wd-value" data-clock>-</span></li>
                  <li><span class="wd-label">Взели по време на прозореца</span><span class="wd-value" data-claims>0</span></li>
                </ul>
              </div>
              <ol class="wd-feed" aria-label="Съобщения" data-feed></ol>
              <p class="wd-status" role="status" aria-live="polite" data-status></p>
            </div>`;
}

export function fusionDemoMarkup() {
  return `<div class="live-sandbox-block wd-demo" data-fusion-demo>
              <div class="sandbox-header"><div class="sandbox-title"><i class="fa-solid fa-dna"></i> Мостове между два артефакта</div></div>
              <div class="wd-pair">
                <label>Първи<select data-side="a"></select></label>
                <label>Втори<select data-side="b"></select></label>
              </div>
              <table class="wd-table" data-bridges><thead><tr><th>Връзка</th><th>Мост</th><th>Сила</th></tr></thead><tbody></tbody></table>
              <p class="wd-status" role="status" aria-live="polite" data-status></p>
            </div>`;
}

export function certificateDemoMarkup() {
  return `<div class="live-sandbox-block wd-demo" data-cert-demo>
              <div class="sandbox-header"><div class="sandbox-title"><i class="fa-solid fa-certificate"></i> Подписан сертификат</div></div>
              <div class="wd-actions">
                <button type="button" class="btn-sandbox primary" data-act="sign"><i class="fa-solid fa-pen-nib"></i> Подпиши</button>
                <button type="button" class="btn-sandbox secondary" data-act="tamper" disabled><i class="fa-solid fa-pen"></i> Вдигни стойност</button>
                <button type="button" class="btn-sandbox secondary" data-act="restore" disabled><i class="fa-solid fa-rotate-left"></i> Върни</button>
              </div>
              <pre class="wd-pre" data-text></pre>
              <ul class="wd-readout">
                <li><span class="wd-label">Публичен ключ (Ed25519)</span><span class="wd-value wd-wait" data-key>още няма ключ</span></li>
                <li><span class="wd-label">Подпис</span><span class="wd-value wd-wait" data-signature>още няма подпис</span></li>
                <li><span class="wd-label">Проверка</span><span class="wd-value wd-wait" data-check>чака подпис</span></li>
              </ul>
              <p class="wd-status" role="status" aria-live="polite" data-status></p>
            </div>`;
}

// ---------- the demos ----------

// The artifacts in one strip that moves by itself. It stops while the mouse or the keyboard is on it, and it can be moved by hand
// (a drag, the wheel or the scroll bar). The list is shown twice, so the end of the strip joins its beginning.
function startShelf(root: HTMLElement, vault: any, open: any) {
  const track = query(root, '.wd-strip-track');
  const items = [...vault.items].sort((x, y) => x.id.localeCompare(y.id));
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  for (const copy of [0, 1]) {
    for (const item of items) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'wd-strip-item';
      button.setAttribute('aria-label', `Артефакт ${item.id}, в пълен размер`);
      const image = document.createElement('img');
      image.src = resolveMediaUrl(`${DATA}vault/${item.file}-s.webp`);
      image.width = 320;
      image.height = 320;
      image.alt = '';
      image.draggable = false;
      image.dataset.noLightbox = 'true';
      const caption = document.createElement('span');
      caption.textContent = item.id;
      button.append(image, caption);
      // The second copy only closes the loop for the eyes, it is not for the keyboard or the screen reader.
      if (copy === 1) { button.tabIndex = -1; button.setAttribute('aria-hidden', 'true'); }
      button.addEventListener('click', () => { if (!moved) open?.(resolveMediaUrl(`${DATA}vault/${item.file}-l.webp`), `Артефакт ${item.id}`); });
      track!.append(button);
    }
  }

  let position = 0;
  let drag: any = null;
  let moved = false;
  let frame = 0;
  let last = 0;
  let onScreen = true;
  const SPEED = 36; // pixels per second
  const half = () => track!.scrollWidth / 2;
  const tick = (now: any) => {
    frame = requestAnimationFrame(tick);
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    // A move by hand (the wheel, the scroll bar) is taken as the new position.
    if (Math.abs(root.scrollLeft - position) > 2) position = root.scrollLeft;
    // It waits while the mouse is on the strip or the keyboard is on one of its pictures. The state is read from the page, not kept from events.
    const paused = root.matches(':hover') || root.querySelector(':focus-visible');
    if (!paused && !drag && onScreen && !reduced && document.visibilityState === 'visible') position += SPEED * dt;
    const loop = half();
    if (loop > 0) {
      if (position >= loop) position -= loop;
      if (position < 0) position += loop;
    }
    if (Math.abs(root.scrollLeft - position) >= 0.5) root.scrollLeft = position;
  };
  frame = requestAnimationFrame(tick);
  const watcher = new IntersectionObserver(entries => { onScreen = entries.some(entry => entry.isIntersecting); });
  watcher.observe(root);

  root.addEventListener('pointerdown', (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag = { x: event.clientX, start: root.scrollLeft };
    moved = false;
  });
  root.addEventListener('pointermove', (event: PointerEvent) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (Math.abs(dx) > 5) moved = true;
    if (moved) { root.scrollLeft = drag.start - dx; position = root.scrollLeft; }
  });
  const release = () => { drag = null; setTimeout(() => { moved = false; }, 0); };
  root.addEventListener('pointerup', release);
  root.addEventListener('pointercancel', release);
  root.addEventListener('pointerleave', () => { if (drag) release(); });
  return () => { cancelAnimationFrame(frame); watcher.disconnect(); };
}

const FEED: Record<string, any> = {
  stirring: ['THE VOID IS STIRRING...', 'Something is moving beneath the surface.'],
  surfaced: ['SOMETHING SURFACED.', 'An Artifact emerged from THE VOID.'],
  window: ['THE WINDOW IS OPEN.', '60 seconds to loot.'],
  sunk: ['IT SANK BACK INTO THE VOID.', 'The Artifact is gone.']
};

function startWarp(root: HTMLElement, vault: any) {
  const picture = query(root, '[data-picture]');
  const placeholder = query(picture, 'span');
  const image = query<HTMLImageElement>(picture, 'img');
  const name = query(root, '[data-name]');
  const stateOut = query(root, '[data-state]');
  const clockOut = query(root, '[data-clock]');
  const claimsOut = query(root, '[data-claims]');
  const feed = query(root, '[data-feed]');
  const status = query(root, '[data-status]');
  const run = query<HTMLButtonElement>(root, '[data-act="run"]');
  const claim = query<HTMLButtonElement>(root, '[data-act="claim"]');
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-rarity]')];
  let rarity = 'RARE';
  let timer: number | ReturnType<typeof setInterval> = 0;
  let claims = 0;
  const pictures = vault.items.filter((item: any) => item.id);
  root.dataset.activeRarity = rarity;

  chips.forEach(chip => chip.addEventListener('click', () => {
    rarity = chip.dataset.rarity!;
    root.dataset.activeRarity = rarity;
    chips.forEach(other => other.setAttribute('aria-pressed', String(other === chip)));
  }));

  const log = (key: string) => {
    const item = document.createElement('li');
    const [title, text] = FEED[key];
    item.innerHTML = '<strong></strong> <span></span>';
    item.querySelector('strong')!.textContent = title;
    item.querySelector('span')!.textContent = text;
    feed!.prepend(item);
    while (feed!.children.length > 5) feed!.lastElementChild!.remove();
  };
  const reset = () => {
    clearInterval(timer);
    placeholder!.hidden = false;
    image!.hidden = true;
    picture!.dataset.phase = 'idle';
    setValue(name, '', null);
  };
  // Runs `render(progress)` for the given real time, then calls `done`.
  const animate = (milliseconds: any, render: any, done: any) => {
    const started = performance.now();
    clearInterval(timer);
    timer = setInterval(() => {
      const progress = Math.min(1, (performance.now() - started) / milliseconds);
      render(progress);
      if (progress === 1) { clearInterval(timer); done(); }
    }, 60);
  };

  run!.addEventListener('click', () => {
    reset();
    claims = 0;
    claimsOut!.textContent = '0';
    feed!.replaceChildren();
    const [min, max] = SPAWN_INTERVALS[rarity];
    const delay = randomInteger(min, max);
    run!.disabled = true;
    claim!.disabled = true;
    chips.forEach(chip => { chip.disabled = true; });
    setValue(stateOut, 'WAITING', 'wait');
    log('stirring');
    status!.textContent = 'Часът на падането е таен. Клиентите не го получават.';
    // The waiting is shown 600 times faster, but not shorter than 2 and not longer than 8 seconds.
    animate(Math.min(8000, Math.max(2000, (delay * 60000) / 600)), (progress: any) => {
      clockOut!.textContent = `${Math.round(progress * delay)} мин`;
    }, () => {
      const item = pictures[randomInteger(0, pictures.length - 1)];
      image!.src = resolveMediaUrl(`${DATA}vault/${item.file}-s.webp`);
      image!.alt = `Артефакт ${item.id}`;
      image!.hidden = false;
      placeholder!.hidden = true;
      picture!.dataset.phase = 'active';
      setValue(name, item.id, null);
      setValue(stateOut, 'ACTIVE', 'ok');
      log('surfaced');
      log('window');
      claim!.disabled = false;
      status!.textContent = `Паднал след ${delay} мин (интервалът за ${rarity} е ${min} до ${max} мин). Прозорецът от 60 секунди е показан 10 пъти по-бързо.`;
      animate(6000, (progress: any) => {
        clockOut!.textContent = `${Math.ceil((1 - progress) * LOOT_WINDOW_SECONDS)} s`;
      }, () => {
        picture!.dataset.phase = 'gone';
        setValue(stateOut, 'IDLE', 'wait');
        setValue(clockOut, '-', null);
        claim!.disabled = true;
        log('sunk');
        status!.textContent = `Прозорецът се затвори. Взели са го ${claims}. След това сървърът взема следващия артефакт от опашката.`;
        run!.disabled = false;
        chips.forEach(chip => { chip.disabled = false; });
      });
    });
  });

  // A claim does not end the window, many players can take the same artifact.
  claim!.addEventListener('click', () => {
    claims++;
    claimsOut!.textContent = String(claims);
    status!.textContent = 'CLAIMED. Прозорецът остава отворен за всички.';
  });
  return () => clearInterval(timer);
}

function startFusion(root: HTMLElement, data: any) {
  const selects = { a: query<HTMLSelectElement>(root, '[data-side="a"]'), b: query<HTMLSelectElement>(root, '[data-side="b"]') };
  const body = query(root, '[data-bridges] tbody');
  const status = query(root, '[data-status]');
  const creatures = data.characters;
  const labelOf = (creature: any) => `${creature.chassis} + ${creature.taxon}`;
  for (const select of Object.values(selects)) {
    creatures.forEach((creature: any, index: number) => {
      const option = document.createElement('option');
      option.value = String(index);
      option.textContent = labelOf(creature);
      select!.append(option);
    });
  }
  // The first pair that has a rule, so the table is not empty at the start.
  let pair = [0, 1];
  search: for (let i = 0; i < creatures.length; i++) for (let j = i + 1; j < creatures.length; j++) {
    if (findBridges(creatures[i], creatures[j]).some(bridge => bridge.rule)) { pair = [i, j]; break search; }
  }
  selects.a!.value = String(pair[0]);
  selects.b!.value = String(pair[1]);

  const update = () => {
    const bridges = findBridges(creatures[Number(selects.a!.value)], creatures[Number(selects.b!.value)]);
    body!.replaceChildren(...bridges.map(bridge => {
      const tr = document.createElement('tr');
      [bridge.relation, `${bridge.source} -> ${bridge.target}`, `${Math.round(bridge.strength * 100)}%`].forEach((text, column) => {
        const td = document.createElement(column === 0 ? 'th' : 'td');
        td.textContent = text;
        if (column === 2) td.className = 'num';
        tr.append(td);
      });
      return tr;
    }));
    status!.textContent = bridges.some(bridge => bridge.rule)
      ? `Намерени правила: ${bridges.length}.`
      : 'Няма правило за тази двойка. Работи резервната връзка, която е по-слаба.';
  };
  selects.a!.addEventListener('change', update);
  selects.b!.addEventListener('change', update);
  update();
}

function startCertificate(root: HTMLElement, certificate: any) {
  const text = query(root, '[data-text]');
  const keyOut = query(root, '[data-key]');
  const signatureOut = query(root, '[data-signature]');
  const check = query(root, '[data-check]');
  const status = query(root, '[data-status]');
  const button = (act: any) => query<HTMLButtonElement>(root, `[data-act="${act}"]`);
  let state: any = null;
  let current = structuredClone(certificate);
  const show = (value: any) => { text!.textContent = JSON.stringify(Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]])), null, 1); };
  show(current);

  const verify = async (value: any) => {
    const ok = await crypto.subtle.verify('Ed25519', state.publicKey, state.signature, encoder.encode(canonicalizeState(value)));
    setValue(check, ok ? 'валиден сертификат' : 'невалиден: подписът не пасва на данните', ok ? 'ok' : 'bad');
  };

  button('sign')!.addEventListener('click', async () => {
    try {
      const pair = await crypto.subtle.generateKey('Ed25519', true, ['sign', 'verify']);
      current = structuredClone(certificate);
      const signature = new Uint8Array(await crypto.subtle.sign('Ed25519', pair.privateKey, encoder.encode(canonicalizeState(current))));
      state = { publicKey: pair.publicKey, signature };
      show(current);
      setValue(keyOut, hex(await crypto.subtle.exportKey('raw', pair.publicKey)), null);
      setValue(signatureOut, base64(signature), null);
      await verify(current);
      button('tamper')!.disabled = false;
      button('restore')!.disabled = true;
      status!.textContent = 'Подписва се текстът с подредени ключове. Ключът е създаден в този браузър.';
    } catch (error: any) {
      status!.textContent = `Този браузър не поддържа Ed25519 в WebCrypto (${error.name}).`;
      button('sign')!.disabled = true;
    }
  });
  button('tamper')!.addEventListener('click', async () => {
    if (!state) return;
    const forged = structuredClone(current);
    const stat = Object.keys(forged.evolution)[0];
    forged.evolution[stat] = 99;
    show(forged);
    await verify(forged);
    button('restore')!.disabled = false;
    status!.textContent = `${stat} е вдигнат на 99 без нов подпис. Проверката се проваля.`;
  });
  button('restore')!.addEventListener('click', async () => {
    if (!state) return;
    show(current);
    await verify(current);
    button('restore')!.disabled = true;
    status!.textContent = 'Оригиналът пак минава проверката.';
  });
}

// Starts all the demos found in root. open(src, alt) shows a picture in full size. Returns a function that stops the timers.
export async function initWorldDemos(root: ParentNode = document, open?: any) {
  const shelf = query(root, '[data-shelf]');
  const warp = query(root, '[data-warp-demo]');
  const fusion = query(root, '[data-fusion-demo]');
  const certificate = query(root, '[data-cert-demo]');
  const stops: any[] = [];
  const load = async (name: string) => {
    const response = await fetch(resolveMediaUrl(`${DATA}${name}`));
    if (!response.ok) throw new Error(`${name}: ${response.status}`);
    return response.json();
  };
  const fail = (part: any, error: any) => {
    const message = part?.querySelector('[data-status]');
    if (message) message.textContent = `Данните не се заредиха (${error.message}).`;
  };
  await Promise.all([
    (shelf || warp) && load('vault.json').then(vault => { if (shelf) stops.push(startShelf(shelf, vault, open)); if (warp) stops.push(startWarp(warp, vault)); }).catch(error => { fail(warp, error); }),
    fusion && load('characters.json').then(data => startFusion(fusion, data)).catch(error => fail(fusion, error)),
    certificate && load('certificate.json').then(data => startCertificate(certificate, data)).catch(error => fail(certificate, error))
  ]);
  return () => stops.forEach(stop => stop());
}
