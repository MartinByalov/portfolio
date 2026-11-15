// Shared data for lesson 3.3 (the folder trip_files). The sizes are measured on the real files in
// lessons/it-8/it-8-3-3/trip_files.zip: size is the original, z1 / z6 / z9 are the sizes after
// Deflate (the ZIP method) at levels 1, 6 (WinRAR Normal) and 9. RAR and the other settings are
// estimated from these in archive-brief.js. Used by predict-measure, archive-brief and copy-places.

export const FILES = [
  {
    "id": "f1",
    "name": "itinerary.txt",
    "kind": "txt",
    "size": 1261100,
    "z1": 55958,
    "z6": 9745,
    "z9": 8579,
    "icon": "fa-file-lines",
    "label": "Текст"
  },
  {
    "id": "f2",
    "name": "map.bmp",
    "kind": "bmp",
    "size": 3072054,
    "z1": 1445153,
    "z6": 1325874,
    "z9": 1321388,
    "icon": "fa-map",
    "label": "Карта (битмап)"
  },
  {
    "id": "f3",
    "name": "report.docx",
    "kind": "docx",
    "size": 132211,
    "z1": 130018,
    "z6": 129929,
    "z9": 129929,
    "icon": "fa-file-word",
    "label": "Отчет (Word)"
  },
  {
    "id": "f4",
    "name": "photo_01.jpg",
    "kind": "jpg",
    "size": 1976664,
    "z1": 1974219,
    "z6": 1975243,
    "z9": 1975243,
    "icon": "fa-file-image",
    "label": "Снимка 1"
  },
  {
    "id": "f5",
    "name": "photo_02.jpg",
    "kind": "jpg",
    "size": 1976304,
    "z1": 1973699,
    "z6": 1974763,
    "z9": 1974763,
    "icon": "fa-file-image",
    "label": "Снимка 2"
  },
  {
    "id": "f6",
    "name": "photo_03.jpg",
    "kind": "jpg",
    "size": 1975977,
    "z1": 1973404,
    "z6": 1974482,
    "z9": 1974482,
    "icon": "fa-file-image",
    "label": "Снимка 3"
  }
];

export const GROUPS = [
  { id: 'txt', label: 'Текстов файл', ext: '.txt', files: ['itinerary.txt'] },
  { id: 'bmp', label: 'Битмап', ext: '.bmp', files: ['map.bmp'] },
  { id: 'docx', label: 'Документ на Word', ext: '.docx', files: ['report.docx'] },
  { id: 'jpg', label: 'Снимки', ext: '.jpg', files: ['photo_01.jpg', 'photo_02.jpg', 'photo_03.jpg'] }
];

export const byName = n => FILES.find(f => f.name === n);
export const sum = (arr, key) => arr.reduce((a, f) => a + f[key], 0);
export const groupFiles = g => g.files.map(byName);
export const saved = (size, z) => size > 0 ? 1 - z / size : 0;

// Buckets for how much a group shrinks with Normal (Deflate level 6)
export const BUCKETS = [
  { id: 'none', label: 'почти нищо', hint: 'под 10 %' },
  { id: 'some', label: 'частично', hint: '10 - 70 %' },
  { id: 'most', label: 'много', hint: 'над 70 %' }
];
export function bucketOf(ratio) { return ratio < 0.10 ? 'none' : ratio < 0.70 ? 'some' : 'most'; }
export function groupRatio(g) { const fs = groupFiles(g); return saved(sum(fs, 'size'), sum(fs, 'z6')); }

export const fmtMB = bytes => (bytes / 1000000).toLocaleString('bg-BG', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' MB';
export const fmtKB = bytes => Math.round(bytes / 1000).toLocaleString('bg-BG') + ' KB';
export const TOTAL = sum(FILES, 'size');

export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
