// Run Vite on port 3000 and a Chromium browser with --remote-debugging-port=9223
// and --autoplay-policy=no-user-gesture-required before running this smoke test.
const pages = await (await fetch('http://127.0.0.1:9223/json')).json();
const ws = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
await new Promise(resolve => { ws.onopen = resolve; });
let id = 0;
const pending = new Map();
ws.onmessage = event => {
  const message = JSON.parse(event.data);
  if (message.id) {
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  } else if (message.method === 'Runtime.exceptionThrown') {
    console.error(JSON.stringify(message.params));
  }
};
const send = (method, params = {}) => new Promise(resolve => {
  pending.set(++id, resolve);
  ws.send(JSON.stringify({ id, method, params }));
});
await send('Runtime.enable');
await send('Page.navigate', { url: `http://127.0.0.1:3000/tests/${process.argv[2] || 'video-export.html'}` });
for (let attempt = 0; attempt < 40; attempt++) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const response = await send('Runtime.evaluate', {
    expression: 'document.getElementById("result")?.textContent', returnByValue: true
  });
  const text = response.result?.result?.value;
  if (text && text !== 'RUNNING') {
    console.log(text);
    if (text.startsWith('PASS') && process.argv[2] === 'presentation-export.html') {
      let base64 = '';
      for (let offset = 0; ; offset += 65536) {
        const chunk = await send('Runtime.evaluate', {
          expression: `window.presentationBase64.slice(${offset}, ${offset + 65536})`, returnByValue: true
        });
        const value = chunk.result.result.value;
        base64 += value;
        if (value.length < 65536) break;
      }
      const { writeFile } = await import('node:fs/promises');
      const { tmpdir } = await import('node:os');
      const { join } = await import('node:path');
      const path = join(tmpdir(), 'lesson-presentation-test.pdf');
      await writeFile(path, Buffer.from(base64, 'base64'));
      console.log(`Generated PDF: ${path}`);
    }
    ws.close();
    process.exit(text.startsWith('PASS') ? 0 : 1);
  }
}
console.error('Video export test timed out.');
ws.close();
process.exit(1);