// Generate resized 960px/1600px WebP scenery images and room manifest from globe project using ffmpeg/ffprobe
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const project = path.resolve(process.argv[2] || '../globe');
const zones = JSON.parse(fs.readFileSync(path.join(project, 'presets', 'canonical-zones.json'), 'utf8')).zones;
const outDir = path.resolve('materials/globe/scenery');
fs.mkdirSync(outDir, { recursive: true });

const rooms: any[] = [];
zones.forEach((zone: any, zoneIndex: any) => {
  // The folder is named like the zone or like its first word.
  const folder = [zone.name, zone.name.split(' ')[0]].map(name => path.join(project, 'scenery', name)).find(candidate => fs.existsSync(candidate));
  if (!folder) throw new Error(`No scenery folder for zone ${zone.zoneId}`);
  const files = fs.readdirSync(folder).filter(name => name.endsWith('.png')).sort();
  const images = files.map((name, index) => {
    const file = `z${String(zoneIndex + 1).padStart(2, '0')}-${index + 1}.webp`;
    const target = path.join(outDir, file);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(folder, name), '-vf', 'scale=960:-2', '-c:v', 'libwebp', '-quality', '72', target]);
    // A larger copy for the full-size view, where the picture can be zoomed.
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(folder, name), '-vf', 'scale=1600:-2', '-c:v', 'libwebp', '-quality', '80', target.replace(/\.webp$/, '-l.webp')]);
    const [width, height] = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', target]).toString().trim().split(',').map(Number);
    return [file, width, height];
  });
  rooms.push(images);
});

// Card thumbnail (wide crop) and header banner (square crop) from one untitled scenery render
const source = path.join(outDir, 'z03-2-l.webp');
const cover = (file: any, filter: any) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', source, '-vf', filter, '-c:v', 'libwebp', '-quality', '80', path.resolve('materials/globe', file)]);
cover('cover.webp', 'crop=iw:ih*0.79:0:ih*0.21,scale=960:-2');
cover('cover-square.webp', 'crop=710:710:640:190,scale=480:480');

const lines = rooms.map(images => `  [${images.map(([file, width, height]: any[]) => `['${file}', ${width}, ${height}]`).join(', ')}]`);
fs.writeFileSync(path.resolve('layout/world-scenery.ts'), `// Made by scripts/make-scenery-images.ts. One row is one room (a zone), a picture is [file, width, height].\nexport const SCENERY: [file: string, width: number, height: number][][] = [\n${lines.join(',\n')}\n];\n`);
console.log(rooms.map(images => images.length).join(' '), 'pictures per room,', rooms.flat().length, 'in all');
