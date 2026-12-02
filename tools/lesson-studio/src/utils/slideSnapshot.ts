import slideCss from '../index.css?inline';
import mathCss from 'katex/dist/katex.min.css?inline';
import { VIDEO_WIDTH, VIDEO_HEIGHT } from './videoSettings';

let embeddedCss = `${slideCss}\n${mathCss}`;
let preparation: Promise<void> | undefined;
const fontFaces: { family: string; css: string }[] = [];
let mathRules = '';
const mathSelectors = new CSSStyleSheet();
mathSelectors.replaceSync(mathCss.replace(/@font-face\s*\{[^}]*\}/g, ''));
const cssCache = new Map<string, string>();

function snapshotCss(stage: Element): string {
  if (!stage.querySelector('.katex')) return slideCss;
  if (!fontFaces.length) return embeddedCss;
  const key = [...new Set(Array.from(stage.querySelectorAll('.katex, .katex *'), node => node.getAttribute('class') || ''))].sort().join('|');
  const cached = cssCache.get(key);
  if (cached) return cached;
  const families = new Set<string>();
  for (const rule of mathSelectors.cssRules) {
    if (rule instanceof CSSStyleRule && rule.style.fontFamily && stage.querySelector(rule.selectorText)) {
      for (const family of rule.style.fontFamily.split(',')) families.add(family.trim().replace(/["']/g, ''));
    }
  }
  const css = `${slideCss}\n${mathRules}\n${fontFaces.filter(face => families.has(face.family)).map(face => face.css).join('\n')}`;
  // Bound the cache across slide changes and animation states.
  if (cssCache.size >= 64) cssCache.clear();
  cssCache.set(key, css);
  return css;
}

/** SVG images cannot load external stylesheets or fonts. Embed them once per export session. */
export function prepareSlideSnapshot(): Promise<void> {
  return preparation ??= (async () => {
    // WOFF2 is sufficient for our supported browsers; do not embed three copies of every font.
    let css = `${slideCss}\n${mathCss.replace(/src:[^;}]+/g, declaration => {
      const woff2 = declaration.match(/url\([^)]*\)\s*format\(["']woff2["']\)/);
      return woff2 ? `src:${woff2[0]}` : declaration;
    })}`;
    const urls = [...new Set([...css.matchAll(/url\(["']?([^\s)'"]+)["']?\)/g)].map(match => match[1]))]
      .filter(url => !url.startsWith('data:') && !url.startsWith('#'));
    const replacements = await Promise.all(urls.map(async url => {
      const response = await fetch(new URL(url, document.baseURI));
      if (!response.ok) throw new Error(`Неуспешно зареждане на шрифт за експорт: ${url}`);
      const blob = await response.blob();
      const data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      });
      return [url, data] as const;
    }));
    for (const [url, data] of replacements) css = css.split(url).join(data);
    embeddedCss = css;
    fontFaces.length = 0;
    mathRules = css.slice(slideCss.length).replace(/@font-face\s*\{[^}]*\}/g, face => {
      const family = face.match(/font-family:\s*([^;}]+)/)?.[1].trim().replace(/["']/g, '');
      if (family) fontFaces.push({ family, css: face });
      return '';
    });
    cssCache.clear();
    await document.fonts.ready;
  })().catch(error => { preparation = undefined; throw error; });
}

/** Data URLs keep foreignObject snapshots origin-clean in Chromium. */
export function slideImageUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Compose the background and content SVGs, in paint order, into one video frame. */
export function serializeSlide(stage: Element): string {
  const layers = Array.from(stage.querySelectorAll('svg')).filter(
    (svg) => !svg.parentElement?.closest('svg')
  );
  if (layers.length < 2) {
    throw new Error('Не е намерено пълното съдържание на слайда за запис.');
  }

  const ns = 'http://www.w3.org/2000/svg';
  const frame = document.createElementNS(ns, 'svg');
  frame.setAttribute('xmlns', ns);
  frame.setAttribute('width', String(VIDEO_WIDTH));
  frame.setAttribute('height', String(VIDEO_HEIGHT));
  // Logical design coordinates scale directly to physical pixels, without a 1600x900 bitmap.
  frame.setAttribute('viewBox', '0 0 1600 900');
  const style = document.createElementNS(ns, 'style');
  style.textContent = snapshotCss(stage);
  frame.appendChild(style);
  const background = document.createElementNS(ns, 'rect');
  background.setAttribute('width', '1600');
  background.setAttribute('height', '900');
  background.setAttribute('fill', '#ffffff');
  frame.appendChild(background);

  for (const layer of layers) {
    const clone = layer.cloneNode(true) as SVGSVGElement;
    clone.removeAttribute('class');
    clone.setAttribute('x', '0');
    clone.setAttribute('y', '0');
    clone.setAttribute('width', '1600');
    clone.setAttribute('height', '900');
    frame.appendChild(clone);
  }
  return new XMLSerializer().serializeToString(frame);
}