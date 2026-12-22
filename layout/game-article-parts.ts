// Small building blocks shared by the two game blog posts (Mellowfin and Stonktrooper).
import { resolveMediaUrl } from '../utils/media.js';

export const escapeHtml = (value: any) => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"]));

export function snippet(id: string, title: string, code: string) {
  return `<div class="code-wrap">
            <div class="code-bar"><div class="code-bar-left"><div class="code-dots"><div class="code-dot d-r"></div><div class="code-dot d-y"></div><div class="code-dot d-g"></div></div><span class="code-fname">${escapeHtml(title)}</span></div><button type="button" class="code-copy-btn" data-target="${id}">Копирай</button></div>
            <pre class="code-body" id="${id}">${escapeHtml(code)}</pre>
          </div>`;
}

export function figure(file: any, width: number, height: number, alt: string, caption: string) {
  const rel = file.startsWith('blog/') ? file : `blog/${file}`;
  return `<figure class="gp-figure"><img src="${resolveMediaUrl(rel)}" width="${width}" height="${height}" loading="lazy" alt="${escapeHtml(alt)}"><figcaption>${caption}</figcaption></figure>`;
}

// Stacked same-size image layers toggled cleanly via radio inputs without JS: layers [{ label, file, alt }]
export function layerSwitch(name: string, width: number, height: number, layers: any, caption: string) {
  const inputs = layers.map((layer: any, index: number) => `<input type="radio" name="${name}" id="${name}-${index}" class="gp-layer-input"${index === 0 ? ' checked' : ''}><label for="${name}-${index}" class="gp-layer-button">${escapeHtml(layer.label)}</label>`).join('');
  const images = layers.map((layer: any) => {
    const rel = layer.file.startsWith('blog/') ? layer.file : `blog/${layer.file}`;
    return `<img src="${resolveMediaUrl(rel)}" width="${width}" height="${height}" loading="lazy" alt="${escapeHtml(layer.alt)}">`;
  }).join('');
  return `<figure class="gp-figure"><div class="gp-switch" role="radiogroup" aria-label="Слой на картината"><div class="gp-layer-buttons">${inputs}</div><div class="gp-stack" style="aspect-ratio:${width}/${height}">${images}</div></div><figcaption>${caption}</figcaption></figure>`;
}

// A row of chips that explain the markers of a figure.
export function legend(items: any) {
  return `<ul class="gp-legend">${items.map(([colour, text]: string[]) => `<li><span class="gp-dot" style="background:${colour}"></span>${text}</li>`).join('')}</ul>`;
}

// The structure of the NFT lesson: a section header with a step badge, then blocks with a subheading, text, numbered lists and callouts.
const SECTION_COLOURS = ['blue', 'orange', 'purple', 'green'];
export const TEN_COLOURS = ['blue', 'orange', 'purple', 'green', 'red', 'cyan', 'pink', 'indigo', 'teal', 'slate'];
export const sectionColour = (index: number, colours = SECTION_COLOURS) => colours[index % colours.length];

// index is the number of the step (1, 2, ...). blocks is the markup of one or more block(...) calls.
export function section(id: string, index: number, title: string, blocks: any, className = 'gp-section', colours = SECTION_COLOURS) {
  return `<section class="tut-section ${className}" id="${id}">
          <div class="sh"><span class="sh-badge bg-${sectionColour(index - 1, colours)}">Стъпка ${index}</span><h2>${title}</h2><div class="line"></div></div>
          ${blocks}
        </section>`;
}

export function summary(title: string, text: string, className = 'gp-section') {
  return `<section class="tut-section ${className} tut-summary">
          <div class="sh"><span class="sh-badge bg-blue">Обобщение</span><h2>${title}</h2><div class="line"></div></div>
          <div class="step-block"><div class="step-body">${text}</div></div>
        </section>`;
}

// A block without a heading, for a viewer or a gallery that needs no words around it.
export function plain(body: any) {
  return `<div class="step-block"><div class="step-body">${body}</div></div>`;
}

export function block(title: string, body: any) {
  return `<div class="step-block">
            <div class="step-head"><h3>${title}</h3></div>
            <div class="step-body">
              ${body}
            </div>
          </div>`;
}

// Numbered list with coloured circles. The text of an item sits in one span, so inline code stays in the line.
export function list(index: number, items: any, label: string, colours = SECTION_COLOURS) {
  return `<ul class="ilist ${sectionColour(index - 1, colours)}"${label ? ` aria-label="${escapeHtml(label)}"` : ''}>${items.map((item: any) => `<li><span>${item}</span></li>`).join('')}</ul>`;
}

export function callout(index: number, html: string, colours = SECTION_COLOURS) {
  return `<div class="callout c-${sectionColour(index - 1, colours)}">${html}</div>`;
}
