// What the reader did on a course page, kept in localStorage.
// A saved value is dropped when the content it belongs to has changed.

export const storeKey = (courseId: string, lessonId: string, componentId: string): string => `course:${courseId}:${lessonId}:${componentId}`;

export function version(content: unknown): string {
  const text = JSON.stringify(content ?? '');
  let hash = 5381;
  for (let i = 0; i < text.length; i++) hash = ((hash * 33) ^ text.charCodeAt(i)) >>> 0;
  return hash.toString(36);
}

export function load(key: string, content: unknown): any {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    return saved && saved.version === version(content) ? saved.value : null;
  } catch (error) {
    return null;
  }
}

export function save(key: string, content: unknown, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify({ version: version(content), value }));
  } catch (error) { /* private mode or full storage: the page still works */ }
}

export function remove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) { /* nothing to remove */ }
}
