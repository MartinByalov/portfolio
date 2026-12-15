// Keep startup failures visible instead of leaving a blank page and a console-only error.
try {
  const previewUrl: string = './preview.js?v=20261103-2';
  await import(previewUrl);
} catch (error) {
  const summary = document.getElementById('summary');
  if (summary) {
    summary.setAttribute('role', 'alert');
    summary.textContent = `Preview could not start: ${error instanceof Error ? error.message : String(error)}`;
  }
  console.error('Foly preview startup failed', error);
}
export {};
