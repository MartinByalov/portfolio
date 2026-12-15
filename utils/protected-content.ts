// Client-side AES-256-GCM decryption for password-protected portfolio sections
import { resolveMediaUrl } from './media.js';

export interface EncryptedHtmlBlob {
  iv: string;
  data: string;
}

function base64ToBytes(b64: string) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export async function decryptProtectedHtml(blob: EncryptedHtmlBlob, base64Key: string) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) throw new Error('Web Crypto API unavailable');
  const rawKey = base64ToBytes(base64Key);
  const key = await subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['decrypt']);
  const iv = base64ToBytes(blob.iv);
  const cipher = base64ToBytes(blob.data);
  const plainBuf = await subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
  const html = new TextDecoder().decode(plainBuf);
  return html.replace(/\{\{MEDIA:([^}]+)\}\}/g, (_match, path) => resolveMediaUrl(String(path).trim()));
}
