import { sourceSite } from './resolver.js';
import { mediaCredit, requiresCardCredit } from './rights.js';
import { t } from './locale.js';
import type { FolyDiscovery } from './types.js';

const label = (category: string): HTMLParagraphElement => h('p', { class: 'card-label' }, category);

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Record<string, any> = {},
  ...children: unknown[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = String(value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  const normalizedChildren = (children.flat(Infinity) as unknown[]).filter(
    (child): child is Node | string => child !== null && child !== undefined && child !== false
  );
  node.append(...normalizedChildren);
  return node;
}

export function discoveryCard(d: FolyDiscovery): HTMLElement {
  if (d.kind === 'fact' && !d.image) throw Error('Fact image required');
  const trivia = d.sourceId === 'opentdb';
  const sourceUrl = d.sourcePageUrl || d.url;
  const answer = d.reveal ? h('p', { class: 'find-answer', hidden: true }, d.reveal) : false;

  let quiz: HTMLElement | undefined;
  const quizOptions = d.options;
  if (d.kind === 'question' && quizOptions?.length) {
    const buttons = quizOptions.map((option) =>
      h(
        'button',
        {
          class: 'quiz-option',
          type: 'button',
          'aria-pressed': 'false',
          onclick: () => {
            if (d.quizChoice !== undefined) return;
            d.quizChoice = option;
            update();
          },
        },
        option
      )
    );
    const update = (): void => {
      if (!d.quizChoice || !quizOptions.includes(d.quizChoice)) return;
      for (const [i, button] of buttons.entries()) {
        button.disabled = true;
        button.setAttribute('aria-pressed', String(quizOptions[i] === d.quizChoice));
        button.classList.toggle('correct', quizOptions[i] === d.reveal);
        button.classList.toggle('wrong', quizOptions[i] === d.quizChoice && d.quizChoice !== d.reveal);
      }
    };
    update();
    quiz = h(
      'div',
      { class: 'quiz', role: 'group', 'aria-label': 'Choose an answer' },
      h('div', { class: 'quiz-options' }, buttons)
    );
  }

  const vector = Boolean(d.image && /(?:\.svg|\/svg)$/i.test(new URL(d.image).pathname));
  const image = d.image
    ? h(
        'div',
        { class: vector ? 'media media-vector' : 'media' },
        h('img', {
          referrerpolicy: 'no-referrer',
          src: d.image,
          alt: d.title,
          decoding: 'async',
          onerror: (event: Event) => (event.target as Element | null)?.closest('.find')?.remove(),
        })
      )
    : false;

  const chartRows = d.chart;
  const chartMax = chartRows ? Math.max(...chartRows.map((item) => item.value)) : 1;
  const chart = chartRows
    ? h(
        'ol',
        { class: 'chart-bars', 'aria-label': `${d.title} data chart` },
        chartRows.map((row) =>
          h(
            'li',
            { class: 'chart-row' },
            h('span', { class: 'chart-term' }, row.label),
            h(
              'span',
              { class: 'chart-track', 'aria-hidden': 'true' },
              h('span', { class: 'chart-bar', style: `width:${Math.max(3, (row.value / chartMax) * 100)}%` })
            ),
            h('span', { class: 'chart-value' }, new Intl.NumberFormat('en-US').format(row.value))
          )
        )
      )
    : false;

  return h(
    'article',
    {
      class: 'find',
      'data-kind': d.kind || 'image',
      lang: d.language,
      dir: d.language === 'ar' ? 'rtl' : 'ltr',
    },
    h('div', { class: 'card-head' }, label(d.category), h('h2', { class: 'card-title' }, displayCopy(d.title))),
    h('div', { class: 'card-line' }),
    image,
    image && h('div', { class: 'card-line card-line-after-image', 'aria-hidden': 'true' }),
    chart,
    d.quote && h('div', { class: 'text-frame' }, d.quote),
    ((!trivia && d.subtitle) || d.description) &&
      h(
        'div',
        { class: 'card-copy' },
        !trivia && d.subtitle && h('strong', {}, displayCopy(d.subtitle)),
        d.description && h('span', {}, displayCopy(d.description))
      ),
    quiz,
    !quiz &&
      answer &&
      h(
        'button',
        {
          class: 'reveal-btn',
          type: 'button',
          onclick: (event: Event) => {
            answer.hidden = false;
            (event.currentTarget as Element | null)?.remove();
          },
        },
        'Reveal answer'
      ),
    !quiz && answer,
    h(
      'div',
      { class: 'find-actions' },
      trivia &&
        h(
          'a',
          {
            class: 'ghost-btn',
            href: new URL('../../index.html#about-trivia', import.meta.url).href,
            target: '_blank',
            rel: 'noopener noreferrer',
            'aria-label': 'About: trivia credits and licence',
          },
          'About'
        ),
      sourceUrl
        ? h('a', { class: 'ghost-btn', href: sourceUrl, target: '_blank', rel: 'noopener noreferrer', title: d.credit || null }, sourceSite(d))
        : h('span', { class: 'ghost-btn', title: d.credit || null }, sourceSite(d))
    ),
    d.kind === 'fact' && factCredit(d),
    !trivia &&
      !['chart', 'fact'].includes(d.kind) &&
      requiresCardCredit(d) &&
      h(
        'p',
        { class: 'card-rights' },
        mediaCredit(d) || sourceSite(d),
        ' · ',
        h(
          'a',
          { href: d.image ? d.rights.mediaLicenseUrl : d.rights.metadataLicenseUrl, target: '_blank', rel: 'noopener noreferrer' },
          d.image ? d.rights.license_name || d.rights.mediaLicense : d.rights.metadataLicense
        ),
        d.rights.originalMediaUrl && [' · ', h('a', { href: d.rights.originalMediaUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Original image')],
        ' · ',
        h('a', { href: sourceUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Source & notices')
      ),
    d.kind === 'chart' &&
      h(
        'p',
        { class: 'card-rights' },
        mediaCredit(d) || sourceSite(d),
        ' · ',
        h('a', { href: d.rights.metadataLicenseUrl, target: '_blank', rel: 'noopener noreferrer' }, d.rights.license_name || d.rights.metadataLicense),
        ' · ',
        h('a', { href: sourceUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Source & notices')
      )
  );
}

export function factCredit(d: FolyDiscovery): HTMLParagraphElement {
  const r = d.rights;
  const link = (href: string | null | undefined, text: string): HTMLAnchorElement =>
    h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, text);
  const notices = [
    ...new Set(
      [r.imageAttribution, r.imageCredit].filter(
        (value): value is string =>
          typeof value === 'string' &&
          !/^(?:own work|self[- ](?:made|photographed))\.?$/i.test(value.trim()) &&
          value !== r.imageCreator
      )
    ),
  ];
  return h(
    'p',
    { class: 'card-rights' },
    link(r.historyUrl || d.url, 'Wikipedia contributors'),
    ' · ',
    link(r.metadataLicenseUrl, 'CC BY-SA 4.0'),
    r.textExcerpted !== false && [' · ', t('excerptShort', d.language)],
    d.machineTranslated && [' · ', t('machineTranslation', d.language)],
    r.mediaLicense?.startsWith('CC BY') && [
      ' · ',
      link(r.originalMediaUrl, (r.imageTitle || '').replace(/^File:/, '')),
      ' - ',
      r.imageCreator || '',
      notices.length ? ` · ${notices.join(' · ')}` : '',
      ' · ',
      link(r.mediaLicenseUrl, r.mediaLicense),
    ]
  );
}

export function displayCopy(value: unknown): string {
  return String(value)
    .replace(/[–—]/g, '-')
    .replace(/;\s*(\p{L})?/gu, (_, letter: string = '') => `. ${letter.toLocaleUpperCase()}`);
}
