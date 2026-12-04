// Copy compiled zone bundles, Three.js r165 runtime, and H3 cell map into materials/globe/runtime (usage: node scripts/make-globe-viewer-data.ts [project] [h3-dir])
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const project = path.resolve(process.argv[2] || '../globe');
const h3Folder = path.resolve(process.argv[3] || '.');
const require = createRequire(path.join(h3Folder, 'package.json'));
const h3 = require('h3-js');
const out = path.resolve('materials/globe/runtime');

const read = (file: any) => JSON.parse(fs.readFileSync(path.join(project, file), 'utf8'));
const copy = (from: string, to: string, change?: (text: string) => string) => {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (!change) return fs.copyFileSync(from, to);
  fs.writeFileSync(to, change(fs.readFileSync(from, 'utf8')));
};

// 1. The scripts of the project. Only the specifier of Three.js changes.
const toThree = (relative: any) => (text: string) => text.replace(/from\s+'three'/g, `from '${relative}'`);
copy(path.join(project, 'scripts/runtime/globe-zone-loader.js'), path.join(out, 'scripts/runtime/globe-zone-loader.js'), toThree('../../three/three.module.js'));
copy(path.join(project, 'scripts/runtime/particle-playback.js'), path.join(out, 'scripts/runtime/particle-playback.js'), toThree('../../three/three.module.js'));
copy(path.join(project, 'scripts/focus-navigation.js'), path.join(out, 'scripts/focus-navigation.js'), toThree('../three/three.module.js'));
copy(path.join(project, 'scripts/diorama-lighting.js'), path.join(out, 'scripts/diorama-lighting.js'), toThree('../three/three.module.js'));
const controls = path.join(out, 'three/TrackballControls.js');
if (fs.existsSync(controls)) fs.writeFileSync(controls, fs.readFileSync(controls, 'utf8').replace(/\} from 'three';/, "} from './three.module.js';"));

// 2. The compiled packages of the ten zones.
const zonesInfo = read('presets/canonical-zones.json').zones;
const focus = [];
for (const zone of zonesInfo) {
  const folder = `world-data/runtime/globe/${zone.zoneId.toLowerCase()}`;
  let bytes = 0;
  for (const name of ['manifest.json', 'runtime.json', 'runtime.bin', 'animation.json', 'animation.bin']) {
    const target = path.join(out, folder, name);
    copy(path.join(project, folder, name), target);
    bytes += fs.statSync(target).size;
  }
  const manifest = read(`${folder}/manifest.json`);
  focus.push({ id: zone.zoneId, center: manifest.bounds.center.map((v: any) => Math.round(v * 100) / 100), radius: Math.round(manifest.bounds.radius * 100) / 100, bytes });
}

// 3. The cells. A cell is [zone, r, g, b, lat, lon, lat1, lon1, ... lat6, lon6] with the numbers rounded to 4 decimals.
const zones = read('world-data/global-zones.json').zones;
const zoneOfCell = new Map();
zones.forEach((zone: any, index: number) => zone.tiles.forEach((cell: any) => zoneOfCell.set(cell, index)));
const tiles = read('world-data/map-tiles.json');
const round = (value: any) => Math.round(value * 1e4) / 1e4;
const cells = tiles.map(([address, lat, lon, r, g, b]: any[]) => {
  const boundary = h3.cellToBoundary(address).flatMap(([la, lo]: number[]) => [round(la), round(lo)]);
  return [zoneOfCell.get(address), round(r), round(g), round(b), round(lat), round(lon), ...boundary];
});
const realized = Object.fromEntries(zonesInfo.map((zone: any, index: number) => [zones.findIndex((entry: any) => entry.working_name === zone.name), index + 1]));
fs.writeFileSync(path.join(out, 'cells.json'), JSON.stringify({ zoneCount: zones.length, realized, focus, cells }));
console.log(`${cells.length} cells, ${zones.length} zones, ${focus.length} packages, ${(focus.reduce((sum, item) => sum + item.bytes, 0) / 1e6).toFixed(1)} MB`);
