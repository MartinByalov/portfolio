import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const dir = path.resolve('media/light-cursors');

// 1. Decode 32bpp .cur into PNG buffer + hotspot
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function encodePngRgba(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', idat), pngChunk('IEND', Buffer.alloc(0))]);
}

function decodeCurToPng(curPath) {
  const buf = fs.readFileSync(curPath);
  const w = buf[6] || 32;
  const h = buf[7] || 32;
  const hotX = buf.readUInt16LE(10);
  const hotY = buf.readUInt16LE(12);
  const offset = buf.readUInt32LE(18);
  const headerSize = buf.readUInt32LE(offset);
  const bpp = buf.readUInt16LE(offset + 14);
  const pixelOffset = offset + headerSize;
  const rgba = Buffer.alloc(w * h * 4);

  if (bpp === 32) {
    for (let y = 0; y < h; y++) {
      const srcY = h - 1 - y;
      for (let x = 0; x < w; x++) {
        const si = pixelOffset + (srcY * w + x) * 4;
        const di = (y * w + x) * 4;
        rgba[di] = buf[si + 2];     // R
        rgba[di + 1] = buf[si + 1]; // G
        rgba[di + 2] = buf[si];     // B
        rgba[di + 3] = buf[si + 3]; // A
      }
    }
  }
  const png = encodePngRgba(w, h, rgba);
  return { width: w, height: h, hotX, hotY, png, dataUrl: `data:image/png;base64,${png.toString('base64')}` };
}

const pointer = decodeCurToPng(path.join(dir, 'pointer.cur'));
const link = decodeCurToPng(path.join(dir, 'link.cur'));
fs.writeFileSync(path.join(dir, 'pointer.png'), pointer.png);
fs.writeFileSync(path.join(dir, 'link.png'), link.png);

// 2. Synthesize realistic mouse click SFX WAV (44.1 kHz, 16-bit mono, 5.5s)
function buildClickSfxWav(durationSec, clickTimes) {
  const sampleRate = 44100;
  const totalSamples = Math.round(durationSec * sampleRate);
  const samples = new Float32Array(totalSamples);

  // Deterministic PRNG for consistent crisp noise burst
  let seed = 0x12345678;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  function addMicroswitchImpulse(timeSec, amplitude, f1, f2, decayRate) {
    const startIdx = Math.floor(timeSec * sampleRate);
    const len = Math.floor(0.022 * sampleRate);
    let lp = 0;
    for (let i = 0; i < len && startIdx + i < totalSamples; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * decayRate);
      const bodyEnv = Math.exp(-t * (decayRate * 0.42));
      const n = rand();
      lp = lp * 0.55 + n * 0.45;
      const snap =
        Math.sin(2 * Math.PI * f1 * t) * 0.52 +
        Math.sin(2 * Math.PI * f2 * t) * 0.33 +
        Math.sin(2 * Math.PI * 580 * t) * 0.18 * bodyEnv +
        lp * 0.55;
      samples[startIdx + i] += amplitude * env * snap;
    }
  }

  for (const t of clickTimes) {
    // Down-stroke click (crisp tactile snap)
    addMicroswitchImpulse(t, 0.88, 1950, 3650, 520);
    // Up-stroke release (softer secondary click 52ms later)
    addMicroswitchImpulse(t + 0.052, 0.42, 1480, 2750, 640);
  }

  const pcm = Buffer.alloc(totalSamples * 2);
  for (let i = 0; i < totalSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    pcm.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }

  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20);  // PCM format
  header.writeUInt16LE(1, 22);  // 1 channel
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);

  return Buffer.concat([header, pcm]);
}

// Scene 1 click times:
// t = 1.25s -> Click Start button on taskbar
// t = 2.75s -> Click Settings icon
// t = 4.20s -> Click Windows Update in left sidebar
const wavBuf = buildClickSfxWav(6.4, [1.25, 3.0, 4.7]);
fs.writeFileSync(path.join(dir, 'scene1-clicks.wav'), wavBuf);

console.log('Pointer hotspot:', pointer.hotX, pointer.hotY, 'Link hotspot:', link.hotX, link.hotY, 'WAV bytes:', wavBuf.length);
