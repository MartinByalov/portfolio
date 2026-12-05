// Choosing a chart: for each question the learner picks a chart type, sees the data drawn that way and learns why
// it fits or not; after the right choice comes a question about reading the chart

import { formatInline } from '../utils/course-text.js';

type Series = { name: string; values: number[] };
type Case = {
  tab: string;
  question: string;
  labels: string[];
  series: Series[];
  xy?: boolean;
  unit?: string;
  correct: string;
  why: Record<string, string>;
  analysis?: { question: string; options: string[]; correct: number; explanation: string };
};

const TYPES: Record<string, { name: string; en: string }> = {
  column: { name: 'Колонна', en: 'Column' },
  bar: { name: 'Лентова', en: 'Bar' },
  line: { name: 'Линейна', en: 'Line' },
  pie: { name: 'Кръгова', en: 'Pie' },
  scatter: { name: 'Точкова', en: 'Scatter' },
  radar: { name: 'Радарна', en: 'Radar' },
};
const COLORS = ['#2563eb', '#f17a3e', '#27ae60', '#8e44ad', '#f59e0b', '#1558a8', '#d97706', '#6366f1', '#0891b2', '#be185d'];
const W = 600, H = 320;

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const num = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',');

// A round top for the axis that splits into four round steps: 1, 2, 4, 8 or 10 times a power of ten
function niceMax(max: number) {
  if (max <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(max)));
  const m = max / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 4 ? 4 : m <= 8 ? 8 : 10) * p;
}

function legend(series: Series[], x: number, y: number) {
  if (series.length < 2) return '';
  return series.map((s, i) => `<g transform="translate(${x + i * 150},${y})"><rect width="12" height="12" rx="2" fill="${COLORS[i % COLORS.length]}"/><text x="18" y="10" class="chl-small">${esc(s.name)}</text></g>`).join('');
}

function axes(top: number, left: number, right: number, bottom: number) {
  let out = '';
  for (let i = 0; i <= 4; i++) {
    const y = bottom - (bottom - top) * i / 4;
    out += `<line x1="${left}" x2="${right}" y1="${y}" y2="${y}" class="chl-grid"/>`;
  }
  return out;
}

function yLabels(top: number, left: number, bottom: number, max: number) {
  let out = '';
  for (let i = 0; i <= 4; i++) out += `<text x="${left - 8}" y="${bottom - (bottom - top) * i / 4 + 4}" text-anchor="end" class="chl-small">${num(max * i / 4)}</text>`;
  return out;
}

function column(c: Case) {
  const left = 52, right = W - 16, top = 34, bottom = H - 58;
  const max = niceMax(Math.max(...c.series.flatMap(s => s.values)));
  const slot = (right - left) / c.labels.length;
  const bw = Math.min(46, slot * 0.7 / c.series.length);
  let bars = '';
  c.labels.forEach((label, i) => {
    c.series.forEach((s, k) => {
      const v = s.values[i] ?? 0;
      const h = (bottom - top) * v / max;
      const x = left + slot * i + slot / 2 - (bw * c.series.length) / 2 + k * bw;
      bars += `<rect x="${x}" y="${bottom - h}" width="${bw - 3}" height="${h}" rx="3" fill="${COLORS[k % COLORS.length]}"><title>${esc(label)}: ${num(v)}</title></rect>`;
      if (c.series.length === 1) bars += `<text x="${x + (bw - 3) / 2}" y="${bottom - h - 6}" text-anchor="middle" class="chl-small chl-strong">${num(v)}</text>`;
    });
    bars += `<text x="${left + slot * i + slot / 2}" y="${bottom + 18}" text-anchor="middle" class="chl-small">${esc(label)}</text>`;
  });
  return axes(top, left, right, bottom) + yLabels(top, left, bottom, max) + bars + legend(c.series, left, H - 22);
}

function bar(c: Case) {
  const left = 128, right = W - 40, top = 16, bottom = H - (c.series.length > 1 ? 40 : 14);
  const max = niceMax(Math.max(...c.series.flatMap(s => s.values)));
  const slot = (bottom - top) / c.labels.length;
  const bh = Math.min(26, slot * 0.72 / c.series.length);
  let out = '';
  for (let i = 0; i <= 4; i++) {
    const x = left + (right - left) * i / 4;
    out += `<line x1="${x}" x2="${x}" y1="${top}" y2="${bottom}" class="chl-grid"/>`;
  }
  c.labels.forEach((label, i) => {
    out += `<text x="${left - 8}" y="${top + slot * i + slot / 2 + 4}" text-anchor="end" class="chl-small">${esc(label)}</text>`;
    c.series.forEach((s, k) => {
      const v = s.values[i] ?? 0;
      const w = (right - left) * v / max;
      const y = top + slot * i + slot / 2 - (bh * c.series.length) / 2 + k * bh;
      out += `<rect x="${left}" y="${y}" width="${w}" height="${bh - 3}" rx="3" fill="${COLORS[k % COLORS.length]}"><title>${esc(label)}: ${num(v)}</title></rect>`;
      if (c.series.length === 1) out += `<text x="${left + w + 6}" y="${y + bh / 2 + 2}" class="chl-small chl-strong">${num(v)}</text>`;
    });
  });
  return out + legend(c.series, left, H - 18);
}

function line(c: Case) {
  const left = 52, right = W - 24, top = 30, bottom = H - 58;
  const all = c.series.flatMap(s => s.values);
  const max = niceMax(Math.max(...all));
  const step = c.labels.length > 1 ? (right - left - 30) / (c.labels.length - 1) : 0;
  let out = axes(top, left, right, bottom) + yLabels(top, left, bottom, max);
  c.labels.forEach((label, i) => { out += `<text x="${left + 15 + step * i}" y="${bottom + 18}" text-anchor="middle" class="chl-small">${esc(label)}</text>`; });
  c.series.forEach((s, k) => {
    const pts = s.values.map((v, i) => [left + 15 + step * i, bottom - (bottom - top) * v / max]);
    out += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${COLORS[k % COLORS.length]}" stroke-width="3" stroke-linejoin="round"/>`;
    pts.forEach((p, i) => { out += `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${COLORS[k % COLORS.length]}"><title>${esc(c.labels[i])}: ${num(s.values[i])}</title></circle>`; });
    if (c.series.length === 1) pts.forEach((p, i) => { out += `<text x="${p[0]}" y="${p[1] - 10}" text-anchor="middle" class="chl-small chl-strong">${num(s.values[i])}</text>`; });
  });
  return out + legend(c.series, left, H - 22);
}

function pie(c: Case) {
  const values = c.series[0].values;
  const total = values.reduce((a, b) => a + b, 0) || 1;
  const cx = 160, cy = H / 2, r = 120;
  let angle = -Math.PI / 2, out = '';
  values.forEach((v, i) => {
    const a = (v / total) * Math.PI * 2;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(angle + a), y2 = cy + r * Math.sin(angle + a);
    const path = a >= Math.PI * 2 - 1e-6
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${COLORS[i % COLORS.length]}"/>`
      : `<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x2},${y2} Z" fill="${COLORS[i % COLORS.length]}" stroke="var(--chl-bg)" stroke-width="2"><title>${esc(c.labels[i])}: ${num(v)}</title></path>`;
    out += path;
    const mid = angle + a / 2;
    if (a > 0.32) out += `<text x="${cx + r * 0.64 * Math.cos(mid)}" y="${cy + r * 0.64 * Math.sin(mid) + 4}" text-anchor="middle" class="chl-small chl-on">${Math.round((v / total) * 100)}%</text>`;
    angle += a;
  });
  const rows = Math.min(values.length, 12);
  const lh = Math.min(22, (H - 30) / rows);
  c.labels.forEach((label, i) => {
    if (i >= 12) return;
    const y = cy - (rows * lh) / 2 + i * lh;
    out += `<rect x="320" y="${y}" width="12" height="12" rx="2" fill="${COLORS[i % COLORS.length]}"/><text x="340" y="${y + 10}" class="chl-small">${esc(label)} (${num(values[i])})</text>`;
  });
  return out;
}

function scatter(c: Case) {
  const left = 52, right = W - 24, top = 24, bottom = H - 52;
  const xs = c.xy ? c.series[0].values : c.labels.map((_, i) => i + 1);
  const ys = c.xy ? c.series[1].values : c.series[0].values;
  const xMax = niceMax(Math.max(...xs)), yMax = niceMax(Math.max(...ys));
  let out = axes(top, left, right, bottom) + yLabels(top, left, bottom, yMax);
  for (let i = 0; i <= 4; i++) out += `<text x="${left + (right - left) * i / 4}" y="${bottom + 18}" text-anchor="middle" class="chl-small">${num(xMax * i / 4)}</text>`;
  xs.forEach((x, i) => {
    out += `<circle cx="${left + (right - left) * x / xMax}" cy="${bottom - (bottom - top) * ys[i] / yMax}" r="6" fill="${COLORS[0]}" fill-opacity="0.8"><title>${esc(c.labels[i])}: ${num(x)} / ${num(ys[i])}</title></circle>`;
  });
  const xName = c.xy ? c.series[0].name : 'Пореден номер';
  const yName = c.xy ? c.series[1].name : c.series[0].name;
  out += `<text x="${(left + right) / 2}" y="${H - 14}" text-anchor="middle" class="chl-small chl-strong">${esc(xName)}</text>`;
  out += `<text x="14" y="${(top + bottom) / 2}" text-anchor="middle" transform="rotate(-90 14 ${(top + bottom) / 2})" class="chl-small chl-strong">${esc(yName)}</text>`;
  return out;
}

function radar(c: Case) {
  const cx = W / 2, cy = H / 2 + 4, r = 112;
  const n = c.labels.length;
  const max = niceMax(Math.max(...c.series.flatMap(s => s.values)));
  const at = (i: number, v: number) => [cx + r * (v / max) * Math.sin((2 * Math.PI * i) / n), cy - r * (v / max) * Math.cos((2 * Math.PI * i) / n)];
  let out = '';
  for (let ring = 1; ring <= 4; ring++) out += `<polygon points="${c.labels.map((_, i) => at(i, (max * ring) / 4).join(',')).join(' ')}" class="chl-grid" fill="none"/>`;
  c.labels.forEach((label, i) => {
    const [x, y] = at(i, max);
    const [lx, ly] = at(i, max * 1.17);
    out += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="chl-grid"/><text x="${lx}" y="${ly + 4}" text-anchor="middle" class="chl-small">${esc(label)}</text>`;
  });
  c.series.forEach((s, k) => {
    out += `<polygon points="${s.values.map((v, i) => at(i, v).join(',')).join(' ')}" fill="${COLORS[k % COLORS.length]}" fill-opacity="0.18" stroke="${COLORS[k % COLORS.length]}" stroke-width="2.5"/>`;
  });
  return out + legend(c.series, 20, H - 18);
}

const DRAW: Record<string, (c: Case) => string> = { column, bar, line, pie, scatter, radar };

export function render(comp: ComponentData) {
  const id = comp.id || 'chart-lab';
  return `
    <section id="${esc(id)}" class="component chl-card">
      ${comp.lead ? `<p class="chl-lead">${formatInline(comp.lead)}</p>` : ''}
      <div class="ab-tabs chl-tabs" role="tablist"></div>
      <div class="chl-stage"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'chart-lab');
  if (!root) return;
  const cases: Case[] = comp.cases || [];
  const types: string[] = comp.types || Object.keys(TYPES);
  const tabs = root.querySelector<HTMLElement>('.chl-tabs')!;
  const stage = root.querySelector<HTMLElement>('.chl-stage')!;
  let cur = 0;
  const state = cases.map(() => ({ pick: '' as string, solved: false, answer: -1 }));

  function paint() {
    const c = cases[cur];
    const s = state[cur];
    tabs.innerHTML = cases.map((x, i) => `
      <button type="button" role="tab" class="ab-tab chl-tab${i === cur ? ' on' : ''}${state[i].solved && (!x.analysis || state[i].answer === x.analysis.correct) ? ' is-done' : ''}" data-i="${i}" aria-selected="${i === cur}">
        <span class="ab-tab-ico" aria-hidden="true">${state[i].solved && (!x.analysis || state[i].answer === x.analysis.correct) ? '<i class="fas fa-check"></i>' : i + 1}</span><span>${esc(x.tab)}</span>
      </button>`).join('');
    const data = `<div class="chl-data"><table><thead><tr><th></th>${c.labels.map(l => `<th scope="col">${esc(l)}</th>`).join('')}</tr></thead><tbody>${c.series.map(sr => `<tr><th scope="row">${esc(sr.name)}</th>${sr.values.map(v => `<td>${num(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const right = s.pick === c.correct;
    stage.innerHTML = `
      <div class="ab-goal"><span>${esc(c.question)}</span></div>
      ${data}
      <p class="hr-q-label">Изберете вид диаграма:</p>
      <div class="chl-types">${types.map(t => `<button type="button" class="chl-type${s.pick === t ? ' on' : ''}" data-t="${t}" aria-pressed="${s.pick === t}"><span>${TYPES[t].name}</span><small>${TYPES[t].en}</small></button>`).join('')}</div>
      ${s.pick ? `
        <figure class="chl-figure">
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(TYPES[s.pick].name)} диаграма: ${esc(c.question)}">${DRAW[s.pick](c)}</svg>
        </figure>
        <div class="pil-feedback ${right ? 'ok' : 'bad'}"><strong>${right ? 'Правилен избор.' : 'Изберете друг вид.'}</strong> ${esc(c.why[s.pick] || '')}</div>` : ''}
      ${right && c.analysis ? `
        <div class="wb-q chl-analysis">
          <p class="hr-q-label">${esc(c.analysis.question)}</p>
          <div class="wb-opts">${c.analysis.options.map((o, i) => `<button type="button" class="tb-opt chl-answer" data-a="${i}" aria-pressed="${s.answer === i}">${esc(o)}</button>`).join('')}</div>
          ${s.answer >= 0 ? `<div class="pil-feedback ${s.answer === c.analysis.correct ? 'ok' : 'bad'}"><strong>${s.answer === c.analysis.correct ? 'Вярно.' : 'Не е вярно.'}</strong> ${s.answer === c.analysis.correct ? esc(c.analysis.explanation) : 'Разгледайте диаграмата и опитайте отново.'}</div>` : ''}
        </div>` : ''}`;
  }

  root.addEventListener('click', e => {
    const t = e.target as Element;
    const tab = t.closest<HTMLElement>('.chl-tab');
    if (tab) { cur = Number(tab.dataset.i); paint(); return; }
    const type = t.closest<HTMLElement>('.chl-type');
    if (type) {
      const s = state[cur];
      s.pick = type.dataset.t!;
      if (s.pick === cases[cur].correct) s.solved = true;
      paint();
      root.querySelector<HTMLElement>(`.chl-type[data-t="${s.pick}"]`)?.focus();
      return;
    }
    const answer = t.closest<HTMLElement>('.chl-answer');
    if (answer) { state[cur].answer = Number(answer.dataset.a); paint(); root.querySelector<HTMLElement>(`.chl-answer[data-a="${answer.dataset.a}"]`)?.focus(); }
  });

  paint();
}
