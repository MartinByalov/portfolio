// Shared dataset for lesson 3.3 measured on trip_files.zip (original and Deflate z1/z6/z9 sizes)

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

export const byName = (n: string) => FILES.find(f => f.name === n);
export const sum = (arr: any, key: string) => arr.reduce((a: any, f: any) => a + f[key], 0);
export const groupFiles = (g: any) => g.files.map(byName);
export const saved = (size: any, z: any) => size > 0 ? 1 - z / size : 0;

export const fmtMB = (bytes: number) => (bytes / 1000000).toLocaleString('bg-BG', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' MB';
export const fmtKB = (bytes: number) => Math.round(bytes / 1000).toLocaleString('bg-BG') + ' KB';
export const TOTAL = sum(FILES, 'size');

export const dots = '<span class="sbx-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
export const bar = (title: string, extra = '') => `<div class="sbx-titlebar">${dots}<span class="sbx-wintitle">${title}</span>${extra}</div>`;
// a result at the right of the title bar takes no extra room and changes no size
export const score = (label: string) => `<span class="ar-score" style="visibility:hidden" aria-live="polite"><strong>${label}:</strong><b class="ar-val"></b></span>`;
export const showScore = (root: HTMLElement, hit: number, of: number, good: boolean) => {
  const box = root.querySelector<HTMLElement>('.ar-score')!, val = box.querySelector<HTMLElement>('.ar-val')!;
  box.style.visibility = ''; val.textContent = `${hit} от ${of}`; val.classList.toggle('bad', !good);
};
export const rich = (s: unknown) => esc(s).replace(/trip_files(\.zip|\\)?|report\.docx|Downloads|\.exe(?![a-z])/g, '<strong>$&</strong>');

export function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"]));
}
