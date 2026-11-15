// A gallery of 3D rooms. The idea and the geometry come from the Showroom template of the models project
// (a room is a back wall, a left wall, a right wall and a floor in CSS 3D, the camera moves inside it and
// the next room slides in from the side). Here it is a box inside the page, sized with container units.
// The camera can also move forward and back inside the room (the buttons, the keys + and -, Ctrl and the wheel, a pinch).
import { escapeHtml } from './game-article-parts.js';

// rooms: [{ title, images: [{ src, large, width, height, alt }] }]
export function renderRoomGallery(rooms, label) {
  const wall = (side, images, offset) => `<div class="wg-side wg-side-${side}">${images.map((image, index) => `<img class="wg-img" data-no-lightbox="true" data-src="${image.src}" data-large="${image.large}" width="${image.width}" height="${image.height}" decoding="async" alt="${escapeHtml(image.alt)}" data-index="${offset + index}">`).join('')}</div>`;
  const roomMarkup = rooms.map((room, index) => {
    // Two pictures on the back wall, the rest is shared by the side walls.
    const back = room.images.slice(0, 2);
    const rest = room.images.slice(2);
    const left = rest.slice(0, Math.ceil(rest.length / 2));
    const right = rest.slice(Math.ceil(rest.length / 2));
    return `<div class="wg-room" data-room="${index}">${wall('back', back, 0)}${wall('left', left, back.length)}${wall('right', right, back.length + left.length)}<div class="wg-side wg-side-bottom"></div></div>`;
  }).join('');
  return `<div class="wg" data-room-gallery data-count="${rooms.length}">
              <div class="wg-stage" tabindex="0" role="group" aria-roledescription="3D галерия" aria-label="${escapeHtml(label)}">
                <div class="wg-scroller">${roomMarkup}</div>
                <button type="button" class="wg-arrow wg-arrow-prev" data-dir="-1" aria-label="Предишна зона"><i class="fa-solid fa-arrow-left"></i></button>
                <button type="button" class="wg-arrow wg-arrow-next" data-dir="1" aria-label="Следваща зона"><i class="fa-solid fa-arrow-right"></i></button>
                <div class="wg-zoom" role="group" aria-label="Приближаване">
                  <button type="button" class="wg-zoom-btn" data-zoom="in" aria-label="Приближи"><i class="fa-solid fa-plus"></i></button>
                  <button type="button" class="wg-zoom-btn" data-zoom="out" aria-label="Отдалечи"><i class="fa-solid fa-minus"></i></button>
                </div>
                <span class="wg-live" role="status" aria-live="polite" data-wg-title></span>
              </div>
            </div>`;
}

// The camera inside the current room: a little forward (26% of the width), and moved on by the zoom.
const ZOOM_STEPS = 6;
const ZOOM_DEPTH = 150; // how far the camera can move forward from its place, in percent of the width of the box
const SPEED = 380;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// Starts every gallery of the page. onOpen(src, alt) shows a picture in full size. Returns a function that removes the listeners.
export function initRoomGalleries(rooms, onOpen, root = document) {
  const stops = [];
  for (const gallery of root.querySelectorAll('[data-room-gallery]')) stops.push(startGallery(gallery, rooms, onOpen));
  return () => stops.forEach(stop => stop());
}

function startGallery(gallery, rooms, onOpen) {
  const controller = new AbortController();
  const { signal } = controller;
  const stage = gallery.querySelector('.wg-stage');
  const scroller = gallery.querySelector('.wg-scroller');
  const roomNodes = [...gallery.querySelectorAll('.wg-room')];
  const title = gallery.querySelector('[data-wg-title]');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let busy = false;
  let tilt = false;
  let frame = 0;
  let zoom = 0; // 0 to ZOOM_STEPS

  const setBusy = value => { busy = value; gallery.dataset.busy = String(value); };
  const insideZ = () => `${26 + (zoom / ZOOM_STEPS) * ZOOM_DEPTH}cqw`;
  const place = ({ x = '0px', y = '0px', z = '0px', rx = 0, ry = 0 }) => `translate3d(${x}, ${y}, ${z}) rotate3d(1,0,0,${rx}deg) rotate3d(0,1,0,${ry}deg)`;
  const apply = (state, speed) => {
    scroller.style.transition = speed ? `transform ${speed}ms ease` : 'none';
    scroller.style.transform = place(state);
  };
  const inside = (extra = {}) => ({ z: insideZ(), ...extra });
  // Pictures are loaded when their room is near, the first room at once.
  const load = index => {
    for (const image of roomNodes[(index + roomNodes.length) % roomNodes.length].querySelectorAll('img[data-src]')) {
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    }
  };
  const show = index => {
    roomNodes.forEach((node, i) => node.classList.toggle('wg-current', i === index));
    title.textContent = rooms[index].title;
    gallery.dataset.zoom = String(zoom);
    load(index - 1);
    load(index);
    load(index + 1);
  };

  function setZoom(next) {
    next = Math.min(ZOOM_STEPS, Math.max(0, next));
    if (next === zoom || busy) return;
    zoom = next;
    gallery.dataset.zoom = String(zoom);
    apply(inside(), reduced ? 0 : 260);
  }

  async function go(target, dir) {
    if (busy || target === current) return;
    setBusy(true);
    tilt = false;
    const from = roomNodes[current];
    const next = roomNodes[target];
    if (reduced) {
      from.classList.remove('wg-current');
      current = target;
      show(target);
      apply(inside(), 0);
      setBusy(false);
      tilt = true;
      return;
    }
    load(target);
    next.style.transform = `translate3d(${dir * 100}%, 0, 0)`;
    next.style.opacity = '1';
    // Back out of the room, slide to the next one, move into it. The same three moves as in the template.
    apply({}, SPEED);
    await wait(SPEED + 30);
    if (signal.aborted) return;
    apply({ x: `${-dir * 100}%` }, SPEED);
    await wait(SPEED + 30);
    if (signal.aborted) return;
    next.classList.add('wg-current');
    from.classList.remove('wg-current');
    from.style.opacity = '0';
    current = target;
    show(target);
    apply({ x: `${-dir * 100}%`, z: insideZ() }, SPEED);
    await wait(SPEED + 30);
    if (signal.aborted) return;
    apply(inside(), 0);
    next.style.transform = '';
    next.style.opacity = '';
    setBusy(false);
    tilt = true;
  }

  const step = dir => go((current + dir + roomNodes.length) % roomNodes.length, dir);

  gallery.querySelectorAll('.wg-arrow').forEach(button => button.addEventListener('click', () => step(Number(button.dataset.dir)), { signal }));
  gallery.querySelectorAll('.wg-zoom-btn').forEach(button => button.addEventListener('click', () => setZoom(zoom + (button.dataset.zoom === 'in' ? 1 : -1)), { signal }));
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
    else if (event.key === '+' || event.key === '=') { event.preventDefault(); setZoom(zoom + 1); }
    else if (event.key === '-') { event.preventDefault(); setZoom(zoom - 1); }
    else if (event.key === '0') { event.preventDefault(); setZoom(0); }
  }, { signal });
  // Ctrl and the wheel (also a pinch on a touchpad) move the camera. A plain wheel keeps scrolling the page.
  stage.addEventListener('wheel', event => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    setZoom(zoom + (event.deltaY < 0 ? 1 : -1));
  }, { signal, passive: false });

  // The mouse turns the camera a little, as in the template (up to 1 degree up and down and 3 degrees left and right).
  stage.addEventListener('mousemove', event => {
    if (!tilt || reduced) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = stage.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      apply(inside({ rx: -(2 * py - 1), ry: 3 * (2 * px - 1) }), 90);
    });
  }, { signal });
  stage.addEventListener('mouseleave', () => { if (tilt) apply(inside(), 300); }, { signal });

  // On a touch screen: one finger swipes to the next room, two fingers pinch to move the camera.
  const touches = new Map();
  let startX = null;
  let swiped = false;
  let pinch = null;
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') { swiped = false; return; }
    touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (touches.size === 1) { startX = event.clientX; swiped = false; }
    if (touches.size === 2) {
      const [a, b] = [...touches.values()];
      pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), zoom };
      startX = null;
      swiped = true;
    }
  }, { signal });
  stage.addEventListener('pointermove', event => {
    if (!touches.has(event.pointerId)) return;
    touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pinch && touches.size === 2) {
      const [a, b] = [...touches.values()];
      setZoom(Math.round(pinch.zoom + (Math.hypot(a.x - b.x, a.y - b.y) / pinch.distance - 1) * ZOOM_STEPS));
    }
  }, { signal });
  const lift = event => {
    if (!touches.has(event.pointerId)) return;
    touches.delete(event.pointerId);
    if (touches.size < 2) pinch = null;
    if (startX !== null && event.type === 'pointerup') {
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 40) { swiped = true; step(dx < 0 ? 1 : -1); }
    }
    if (!touches.size) startX = null;
  };
  stage.addEventListener('pointerup', lift, { signal });
  stage.addEventListener('pointercancel', lift, { signal });

  // A click on a picture shows it in full size, where it can be zoomed more.
  stage.addEventListener('click', event => {
    const picture = event.target.closest?.('.wg-img');
    if (!picture || swiped || busy || !picture.getAttribute('src')) return;
    onOpen?.(picture.dataset.large || picture.getAttribute('src'), picture.alt);
  }, { signal });

  apply(inside(), 0);
  show(0);
  gallery.dataset.busy = 'false';
  tilt = true;

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
  };
}
