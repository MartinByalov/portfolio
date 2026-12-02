import { SAMPLE_RATE, MAX_DURATION, outputFilename, validateFile, toTranscript } from './transcript.js';

const ui = Object.fromEntries(['file', 'file-info', 'audio', 'language', 'start', 'cancel',
  'status', 'progress', 'result', 'download', 'summary', 'transcript', 'json'].map(id => [id, document.getElementById(id)]));
let file, audioUrl, worker, output, busy = false, generation = 0;

function status(text, error = false) {
  ui.status.textContent = text;
  ui.status.classList.toggle('error', error);
}

function setBusy(value) {
  busy = value;
  ui.file.disabled = value;
  ui.language.disabled = value;
  ui.start.disabled = value || !file;
  ui.cancel.hidden = !value;
  ui.progress.hidden = !value;
  ui.progress.removeAttribute('value');
}

function resetWorker() {
  worker?.terminate();
  worker = undefined;
}

function fail(message) {
  resetWorker();
  setBusy(false);
  status(`Грешка: ${message}`, true);
}

ui.file.addEventListener('change', () => {
  generation++;
  output = undefined;
  ui.result.hidden = true;
  ui.json.textContent = '';
  ui.transcript.textContent = '';
  file = undefined;
  ui.audio.pause();
  ui.audio.removeAttribute('src');
  ui.audio.load();
  ui.audio.hidden = true;
  if (audioUrl) URL.revokeObjectURL(audioUrl);
  audioUrl = undefined;
  ui['file-info'].textContent = 'Няма избран файл.';
  try {
    const selected = ui.file.files[0];
    validateFile(selected);
    file = selected;
    audioUrl = URL.createObjectURL(file);
    ui.audio.src = audioUrl;
    ui.audio.hidden = false;
    ui['file-info'].textContent = `${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} MB`;
    status('Готово за транскрибиране. Проверете избрания език.');
  } catch (error) {
    status(error.message, true);
  }
  setBusy(false);
});

async function decodeAudio(selected) {
  const context = new AudioContext();
  try {
    const decoded = await context.decodeAudioData(await selected.arrayBuffer());
    if (decoded.duration > MAX_DURATION) throw new Error('Записът е по-дълъг от 15 минути. Разделете го на по-кратки файлове.');
    if (!decoded.length) throw new Error('Аудиото е празно.');
    const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * SAMPLE_RATE), SAMPLE_RATE);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start();
    const mono = await offline.startRendering();
    return { samples: mono.getChannelData(0), duration: decoded.duration };
  } finally {
    await context.close();
  }
}

ui.start.addEventListener('click', async () => {
  if (busy || !file) return;
  const job = ++generation;
  const language = ui.language.value;
  output = undefined;
  ui.result.hidden = true;
  ui.audio.pause();
  setBusy(true);
  status('Декодиране на аудиото и преобразуване към 16 kHz…');
  try {
    const { samples, duration } = await decodeAudio(file);
    if (job !== generation) return;
    worker ??= new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    worker.onerror = event => {
      if (job === generation) fail(event.message || 'Неуспешно зареждане на обработващия модул.');
    };
    worker.onmessage = ({ data }) => {
      if (job !== generation) return;
      if (data.type === 'status') {
        status(data.text);
        ui.progress.removeAttribute('value');
      } else if (data.type === 'progress') {
        status(`Изтегляне: ${data.file} (${Math.round(data.progress || 0)}%)`);
        ui.progress.value = data.progress || 0;
      } else if (data.type === 'error') {
        fail(`${data.message}. Проверете интернет връзката и наличната памет и опитайте отново.`);
      } else if (data.type === 'complete') {
        try {
          output = toTranscript(data.result, duration, language);
          ui.transcript.textContent = output.transcript || 'Не е разпозната реч.';
          ui.json.textContent = JSON.stringify(output, null, 2);
          ui.summary.textContent = `${output.words.length} думи · ${duration.toFixed(2)} секунди · ${outputFilename(file.name)}`;
          ui.result.hidden = false;
          setBusy(false);
          const missingTimings = output.words.filter(word => word.start === null || word.end === null).length;
          status(missingTimings
            ? `Текстът е готов, но ${missingTimings} думи имат непълни времеви маркери (null в JSON). Можете да изтеглите резултата. За по-точни маркери опитайте с по-кратък запис.`
            : 'Обработката приключи. Можете да изтеглите JSON файла.', missingTimings > 0);
        } catch (error) { fail(error.message); }
      }
    };
    worker.postMessage({ type: 'transcribe', audio: samples, language }, [samples.buffer]);
  } catch (error) {
    if (job === generation) fail(error.message || 'Браузърът не може да декодира този аудиофайл.');
  }
});

ui.cancel.addEventListener('click', () => {
  generation++;
  resetWorker();
  setBusy(false);
  status('Обработката е прекратена. Можете да опитате отново.');
});

ui.download.addEventListener('click', () => {
  if (!output || !file) return;
  const blob = new Blob([JSON.stringify(output, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = outputFilename(file.name);
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

if (location.protocol === 'file:') {
  ui.file.disabled = true;
  status('Отворете страницата през локален HTTP сървър, а не с двоен клик. В папката на проекта изпълнете npm start и отворете localhost:8000.', true);
} else if (!window.AudioContext || !window.OfflineAudioContext || !window.Worker || !window.WebAssembly) {
  ui.file.disabled = true;
  status('Браузърът не поддържа необходимите Web Audio, Worker или WebAssembly функции.', true);
}