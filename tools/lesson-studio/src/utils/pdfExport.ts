import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LessonData, SceneDefinition } from '../types/lesson';
import { LessonStage } from '../components/stage/LessonStage';
import { prepareSlideSnapshot, serializeSlide, slideImageUrl } from './slideSnapshot';

// Fully revealed summary frames, before outgoing transitions fade any content.
// These times correspond to the animation phases in the slide components.
const SUMMARY_TIMES: Record<number, number> = {
  1: 18,
  2: 29,
  3: 35,
  4: 40,
  5: 48,
  6: 56,
  7: 48,
  8: 44,
  9: 46,
  10: 48,
  11: 44,
  12: 46.5,
  13: 37,
  14: 88,
  15: 55,
  16: 89,
  17: 53.28
};

export function createSummarySvg(scene: SceneDefinition): string {
  const sceneLocalTime = SUMMARY_TIMES[scene.sceneNumber];
  if (sceneLocalTime === undefined) {
    throw new Error(`Няма изглед за експортиране на слайд ${scene.sceneNumber}.`);
  }
  // Detached markup: exporting must not seek, pause, or replace the live stage.
  const container = document.createElement('div');
  container.innerHTML = renderToStaticMarkup(createElement(LessonStage, { scene, sceneLocalTime }));
  return serializeSlide(container);
}

async function renderSlideImage(scene: SceneDefinition): Promise<Uint8Array<ArrayBuffer>> {
  const url = slideImageUrl(createSummarySvg(scene));
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error(`Неуспешно изобразяване на слайд ${scene.sceneNumber}.`));
      image.src = url;
    });
    const canvas = document.createElement('canvas');
    // Twice the slide's native coordinate space, for legible formulas and labels.
    canvas.width = 3200;
    canvas.height = 1800;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Браузърът не може да изобрази слайдовете.');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(result => result ? resolve(result) : reject(new Error('Неуспешно създаване на изображение.')), 'image/jpeg', 0.97);
    });
    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Image-only PDF: one fully revealed 16:9 slide per page, without font substitution. */
export async function createLessonPDF(lesson: LessonData): Promise<Blob> {
  if (!lesson.scenes.length) throw new Error('Няма слайдове за изтегляне.');
  await prepareSlideSnapshot();
  // Small, self-contained PDF writer for JPEG pages; offsets count bytes, not characters.
  const encoder = new TextEncoder();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  const offsets: number[] = [0];
  let length = 0;
  const append = (data: string | Uint8Array<ArrayBuffer>) => {
    const bytes = typeof data === 'string' ? encoder.encode(data) : data;
    chunks.push(bytes);
    length += bytes.byteLength;
  };
  const object = (id: number, dictionary: string, stream?: Uint8Array<ArrayBuffer>) => {
    offsets[id] = length;
    append(`${id} 0 obj\n${dictionary}\n`);
    if (stream) {
      append('stream\n');
      append(stream);
      append('\nendstream\n');
    }
    append('endobj\n');
  };
  append('%PDF-1.4\n');
  append(new Uint8Array([37, 226, 227, 207, 211, 10]));
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  const pages = lesson.scenes.map((_, index) => `${3 + index * 3} 0 R`).join(' ');
  object(2, `<< /Type /Pages /Count ${lesson.scenes.length} /Kids [${pages}] >>`);
  for (const [index, scene] of lesson.scenes.entries()) {
    const id = 3 + index * 3;
    const image = await renderSlideImage(scene);
    object(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 960 540] /Resources << /XObject << /Slide ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`);
    const content = encoder.encode('q\n960 0 0 540 0 0 cm\n/Slide Do\nQ\n');
    object(id + 1, `<< /Length ${content.length} >>`, content);
    object(id + 2, `<< /Type /XObject /Subtype /Image /Width 3200 /Height 1800 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>`, image);
  }
  const xref = length;
  append(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (const offset of offsets.slice(1)) append(`${offset.toString().padStart(10, '0')} 00000 n \n`);
  append(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks, { type: 'application/pdf' });
}

export async function exportLessonToPDF(lesson: LessonData): Promise<void> {
  const pdf = await createLessonPDF(lesson);
  const name = lesson.title.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_').trim() || 'Presentation';
  const url = URL.createObjectURL(pdf);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${name}.pdf`;
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}