// Numbered pins with thin leader lines drawn over the 3D stage

import type { CalloutLayoutItem } from '../data/types.js';

const SVG = 'http://www.w3.org/2000/svg';

export interface CalloutLayer {
  show: (items: CalloutLayoutItem[], selectedId: string | null) => void;
  clear: () => void;
}

interface Callout {
  mark: SVGGElement;
  line: SVGLineElement;
  dot: SVGCircleElement;
  pin: HTMLButtonElement;
  number: HTMLSpanElement;
  label: HTMLSpanElement;
}

export function createCalloutLayer(container: HTMLElement, select: (id: string | null) => void): CalloutLayer {
  const layer = document.createElement('div');
  layer.className = 'hw-callouts';
  const lines = document.createElementNS(SVG, 'svg');
  lines.setAttribute('aria-hidden', 'true');
  layer.appendChild(lines);
  container.appendChild(layer);
  const callouts = new Map<string, Callout>();

  function create(id: string): Callout {
    const mark = document.createElementNS(SVG, 'g');
    const line = document.createElementNS(SVG, 'line');
    const dot = document.createElementNS(SVG, 'circle');
    mark.append(line, dot);
    lines.appendChild(mark);
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'hw-pin';
    const number = document.createElement('span');
    number.className = 'hw-pin-number';
    const label = document.createElement('span');
    label.className = 'hw-pin-label';
    pin.append(number, label);
    pin.addEventListener('click', event => {
      event.stopPropagation();
      select(pin.classList.contains('selected') ? null : id);
    });
    layer.appendChild(pin);
    const callout = { mark, line, dot, pin, number, label };
    callouts.set(id, callout);
    return callout;
  }

  function hide(callout: Callout) {
    callout.mark.style.display = 'none';
    callout.mark.classList.remove('selected');
    callout.pin.hidden = true;
    callout.pin.classList.remove('selected');
  }

  return {
    show(items, selectedId) {
      const shown = new Set(items.map(item => item.id));
      callouts.forEach((callout, id) => { if (!shown.has(id)) hide(callout); });
      for (const item of items) {
        const callout = callouts.get(item.id) || create(item.id);
        const selected = item.id === selectedId;
        callout.mark.style.display = '';
        callout.mark.classList.toggle('selected', selected);
        callout.line.setAttribute('x1', String(item.anchorX));
        callout.line.setAttribute('y1', String(item.anchorY));
        callout.line.setAttribute('x2', String(item.pinX));
        callout.line.setAttribute('y2', String(item.pinY));
        callout.dot.setAttribute('cx', String(item.anchorX));
        callout.dot.setAttribute('cy', String(item.anchorY));
        callout.dot.setAttribute('r', selected ? '3.5' : '2.3');
        callout.pin.hidden = false;
        callout.pin.classList.toggle('selected', selected);
        callout.pin.setAttribute('aria-pressed', String(selected));
        callout.pin.title = `${item.index}. ${item.label}`;
        callout.pin.setAttribute('aria-label', callout.pin.title);
        callout.number.textContent = String(item.index);
        callout.label.textContent = item.label;
        callout.pin.style.transform = `translate(${Math.round(item.pinX)}px, ${Math.round(item.pinY)}px) translate(-50%, -50%)`;
      }
    },
    clear() {
      callouts.forEach(callout => {
        callout.mark.remove();
        callout.pin.remove();
      });
      callouts.clear();
    },
  };
}
