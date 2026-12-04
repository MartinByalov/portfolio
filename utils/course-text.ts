// Text formatting shared by the course pages: `code`, **bold** and blank-line paragraphs

const ENTITIES: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
};

export function escapeText(value: unknown): string {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ENTITIES[ch]);
}

export function formatInline(value: unknown): string {
  // Code spans are set aside first, so asterisks inside code are never read as bold
  const codes: string[] = [];
  const marked = String(value == null ? '' : value).replace(/`([^`]+)`/g, (match, code) => `\u0000${codes.push(code) - 1}\u0000`);
  return escapeText(marked)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\u0000(\d+)\u0000/g, (match, index) => `<code>${escapeText(codes[Number(index)])}</code>`);
}

export function formatParagraphs(value: unknown): string {
  return String(value || '').split(/\n\s*\n/).filter(Boolean).map(part => `<p>${formatInline(part)}</p>`).join('');
}
