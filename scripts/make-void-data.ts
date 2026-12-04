// Prepare secret-drop vault WebP artifacts, hybrid character specs, and redacted evolution certificate in materials/void
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const project = path.resolve(process.argv[2] || '../the-void');
const out = path.resolve('materials/void');
const vault = path.join(out, 'vault');
fs.mkdirSync(vault, { recursive: true });

// 1. Convert archive artifact images to standardized va-NNNNNN WebP IDs
const files = fs.readdirSync(path.join(project, 'archive')).filter(name => name.endsWith('.png')).sort();
const serialOf = (name: string) => /^VA_(\d{6})\.png$/.exec(name)?.[1];
let nextSerial = Math.max(0, ...files.map(serialOf).filter(Boolean).map(Number)) + 1;
const list = files.map(name => {
  const serial = serialOf(name) || String(nextSerial++).padStart(6, '0');
  const base = `va-${serial}`;
  const source = path.join(project, 'archive', name);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', source, '-vf', 'scale=320:-2', '-c:v', 'libwebp', '-quality', '78', path.join(vault, `${base}-s.webp`)]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', source, '-c:v', 'libwebp', '-quality', '82', path.join(vault, `${base}-l.webp`)]);
  return { id: `VA-${serial}`, file: base };
}).sort((a, b) => a.id.localeCompare(b.id));
fs.writeFileSync(path.join(out, 'vault.json'), JSON.stringify({ size: 1254, items: list }));

// 2. The creatures of the semantic engine.
const batch = JSON.parse(fs.readFileSync(path.join(project, 'data', 'characters-batch-50.json'), 'utf8'));
const characters = batch.characters.map((item: any) => ({ name: item.name, chassis: item.hostChassis, taxon: item.organicTaxon, anatomy: item.anatomy, traits: item.semanticTraits }));
fs.writeFileSync(path.join(out, 'characters.json'), JSON.stringify({ generator: batch.generator, characters }));

// 3. One certificate of an evolution, without the signature of the server.
const registry: Record<string, any> = JSON.parse(fs.readFileSync(path.join(project, 'data', 'instance-registry.json'), 'utf8'));
const instance = Object.values(registry).find(item => item.certificate);
const { signature, ...certificate } = instance.certificate;
fs.writeFileSync(path.join(out, 'certificate.json'), JSON.stringify(certificate));

console.log(`${list.length} pictures, ${characters.length} creatures, certificate of ${certificate.instanceId}`);
