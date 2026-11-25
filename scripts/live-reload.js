// Automatic live reload is disabled by default so edits do not refresh open pages unexpectedly.
// To re-enable temporarily in the browser console: localStorage.setItem('live-reload', 'on')
if (window.EventSource && window.localStorage?.getItem('live-reload') === 'on') {
  const source = new EventSource('/__live_reload');
  source.addEventListener('reload', () => window.location.reload());
  source.onerror = () => {
    // EventSource reconnects automatically when the development server returns.
  };
}