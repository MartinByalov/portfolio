// Interactive demos for the 2D Combat Engine & Studio blog post:
// 1. Animated 4-class header showcase (Warrior, Paladin, Priest, Mage) rendered via real Rigby2D skeletons
// 2. Full playable 2D Raid Arena (procedural arena, Y-sort, boss telegraphs, 4 classes/specs, keyboard Q/W/E/R + Spells menu, real VFX)
// 3. Real Canvas 2D Studio Gear Compositor (gear_pipeline.js logic over real sprite atlases & sockets.json)

import { resolveMediaUrl } from '../utils/media.js';

const ASSET_BASE = resolveMediaUrl('blog/sprite-gear');
const RT = `${ASSET_BASE}/runtime`;

export interface AbilityDef {
  name: string;
  type: 'hit' | 'interrupt' | 'shield' | 'heal';
  dmg?: number;
  heal?: number;
  stun?: number;
  dur?: number;
  cd: number;
  vfx: string;
  icon: [number, number]; // [col, row] in runtime/ui/skill_icons.png (15x8 grid of 24x24 icons; row+1 is cooldown grey)
  desc: string;
}

export interface SpecDef {
  label: string;
  mult: number;
  weapon: string;
  weaponLabel: string;
  wt: string;
  shield: string;
  st: string;
  castColor?: string;
  autoVfx?: string;
  abilities: Record<'Q' | 'W' | 'E' | 'R', AbilityDef>;
}

export interface ClassDef {
  id: string;
  name: string;
  role: string;
  ranged: boolean;
  color: string;
  autoDmg: number;
  autoInterval: number;
  specs: Record<string, SpecDef>;
  look: { armor: string; hair: string; female: boolean; dress: boolean; hairStyle: string; head: string };
}

export const GAME_CLASSES: Record<string, ClassDef> = {
  warrior: {
    id: 'warrior', name: 'Warrior', role: 'Melee Tank / Arms', ranged: false, color: '#c79c6e',
    autoDmg: 22, autoInterval: 1.4,
    look: { armor: '#c79c6e', hair: '#4d331f', female: false, dress: false, hairStyle: '', head: '' },
    specs: {
      tank: {
        label: 'Tank (Prot)', mult: 0.8, weapon: 'baked', weaponLabel: '1H Broadsword + Shield', wt: '#ffffff', shield: 'baked', st: '#ffffff',
        autoVfx: 'impacts/hit-spark',
        abilities: {
          Q: { name: 'Heroic Strike', type: 'hit', dmg: 70, cd: 4.0, vfx: 'melee/sword-combo', icon: [13, 0], desc: 'Fast close-range sword slash combo.' },
          W: { name: 'Shield Slam', type: 'interrupt', dmg: 90, stun: 2.0, cd: 6.0, vfx: 'impacts/ground-slam', icon: [7, 0], desc: 'Heavy shield slam interrupting and stunning for 2.0s.' },
          E: { name: 'Shield Wall', type: 'shield', dur: 4.0, cd: 12.0, vfx: 'impacts/parry', icon: [1, 4], desc: 'Steel parry wall reducing incoming damage by 50%.' },
          R: { name: 'Revenge', type: 'hit', dmg: 200, cd: 18.0, vfx: 'impacts/crit-hit', icon: [9, 4], desc: 'Heavy steel counterstrike for massive burst damage.' }
        }
      },
      damage: {
        label: 'Damage (Arms)', mult: 1.25, weapon: 'greatsword', weaponLabel: '2H Greatsword', wt: '#ffffff', shield: '', st: '#ffffff',
        autoVfx: 'impacts/hit-spark',
        abilities: {
          Q: { name: 'Mortal Strike', type: 'hit', dmg: 95, cd: 4.0, vfx: 'melee/axe-smear', icon: [11, 0], desc: 'Wide two-handed greatsword cleave.' },
          W: { name: 'Pummel', type: 'interrupt', dmg: 60, stun: 2.0, cd: 8.0, vfx: 'impacts/punch-hit', icon: [7, 0], desc: 'Concussive pommel smash interrupting boss cast.' },
          E: { name: 'Die by the Sword', type: 'shield', dur: 3.5, cd: 14.0, vfx: 'impacts/parry', icon: [13, 0], desc: 'Defensive blade parry cutting damage by 50%.' },
          R: { name: 'Execute', type: 'hit', dmg: 240, cd: 18.0, vfx: 'impacts/rock-shatter', icon: [9, 4], desc: 'Crushing two-handed execution blow.' }
        }
      }
    }
  },
  paladin: {
    id: 'paladin', name: 'Paladin', role: 'Melee Prot / Retribution', ranged: false, color: '#f5c740',
    autoDmg: 24, autoInterval: 1.5,
    look: { armor: '#f2ebcc', hair: '#f2c766', female: false, dress: false, hairStyle: '', head: '' },
    specs: {
      tank: {
        label: 'Tank (Prot)', mult: 0.8, weapon: 'sw1h_a17', weaponLabel: 'Amber Blade + Gold Shield', wt: '#ffffff', shield: 'shield_kite_gold', st: '#ffffff',
        autoVfx: 'holy/holy-smite',
        abilities: {
          Q: { name: "Avenger's Shield", type: 'hit', dmg: 85, cd: 3.5, vfx: 'holy/holy-smite', icon: [0, 4], desc: 'Radiant blade and shield strike infused with light.' },
          W: { name: 'Hammer of Justice', type: 'interrupt', stun: 2.5, cd: 12.0, vfx: 'melee/hammer-smash', icon: [10, 4], desc: 'Golden hammer smash stunning the boss for 2.5s.' },
          E: { name: 'Ardent Defender', type: 'shield', dur: 4.0, cd: 14.0, vfx: 'holy/barrier-block', icon: [4, 4], desc: 'Sacred light barrier cutting incoming damage by 50%.' },
          R: { name: 'Consecration', type: 'hit', dmg: 195, cd: 18.0, vfx: 'holy/divine-beam', icon: [7, 4], desc: 'Calls down a searing pillar of radiant light.' }
        }
      },
      damage: {
        label: 'Damage (Ret)', mult: 1.25, weapon: 'greatsword', weaponLabel: '2H Greatsword', wt: '#ffe699', shield: '', st: '#ffffff',
        autoVfx: 'holy/holy-smite',
        abilities: {
          Q: { name: 'Crusader Strike', type: 'hit', dmg: 100, cd: 3.0, vfx: 'melee/sword-combo', icon: [10, 4], desc: 'Heavy two-handed greatsword blow.' },
          W: { name: 'Rebuke', type: 'interrupt', dmg: 65, stun: 2.0, cd: 10.0, vfx: 'impacts/shockwave-ring', icon: [7, 0], desc: 'Radiant shockwave interrupting the boss cast.' },
          E: { name: 'Divine Shield', type: 'shield', dur: 3.0, cd: 15.0, vfx: 'holy/shield-bubble', icon: [4, 4], desc: 'Golden holy bubble cutting incoming damage by 50%.' },
          R: { name: 'Avenging Wrath', type: 'hit', dmg: 235, cd: 20.0, vfx: 'holy/divine-beam', icon: [7, 4], desc: 'Unleashes a devastating divine beam strike.' }
        }
      }
    }
  },
  priest: {
    id: 'priest', name: 'Priest', role: 'Ranged Shadow / Holy', ranged: true, color: '#ebf0fa',
    autoDmg: 16, autoInterval: 1.6,
    look: { armor: '#e0f2ff', hair: '#ededf5', female: true, dress: true, hairStyle: 'bob', head: 'halo' },
    specs: {
      damage: {
        label: 'Damage (Shadow)', mult: 1.0, weapon: 'staff', weaponLabel: 'Shadow Staff', wt: '#a78bfa', shield: '', st: '#ffffff',
        castColor: '#a78bfa', autoVfx: 'shadow/shadow-bolt',
        abilities: {
          Q: { name: 'Mind Blast', type: 'hit', dmg: 85, cd: 3.0, vfx: 'shadow/shadow-bolt', icon: [0, 2], desc: 'Ranged shadow bolt blasted from 480 px.' },
          W: { name: 'Silence', type: 'interrupt', stun: 2.0, cd: 10.0, vfx: 'shadow/curse', icon: [1, 2], desc: 'Shadow curse silencing the boss from range.' },
          E: { name: 'Dispersion', type: 'shield', dur: 4.5, cd: 13.0, vfx: 'shadow/shadow-tendrils', icon: [9, 6], desc: 'Protective shadow tendrils cutting damage by 50%.' },
          R: { name: 'Void Eruption', type: 'hit', dmg: 210, cd: 18.0, vfx: 'shadow/void-implosion', icon: [6, 2], desc: 'Collapses void energy on the boss from range.' }
        }
      },
      healer: {
        label: 'Healer (Holy)', mult: 0.75, weapon: 'staff_holy', weaponLabel: 'Holy Staff', wt: '#ffe680', shield: '', st: '#ffffff',
        castColor: '#ffe680', autoVfx: 'holy/holy-smite',
        abilities: {
          Q: { name: 'Smite', type: 'hit', dmg: 75, cd: 3.0, vfx: 'holy/holy-smite', icon: [0, 2], desc: 'Searing bolt of holy light from 480 px range.' },
          W: { name: 'Chastise', type: 'interrupt', stun: 2.5, cd: 11.0, vfx: 'status/stun-stars', icon: [1, 2], desc: 'Blinds and stuns the boss from range for 2.5s.' },
          E: { name: 'Flash Heal', type: 'heal', heal: 260, cd: 9.0, vfx: 'holy/holy-heal', icon: [9, 6], desc: 'Instantly restores 260 HP with radiant holy light.' },
          R: { name: 'Holy Fire', type: 'hit', dmg: 185, cd: 16.0, vfx: 'holy/divine-beam', icon: [6, 2], desc: 'Calls down a ranged pillar of sacred light.' }
        }
      }
    }
  },
  mage: {
    id: 'mage', name: 'Mage', role: 'Ranged Frost / Fire', ranged: true, color: '#69ccf0',
    autoDmg: 18, autoInterval: 1.6,
    look: { armor: '#4073d9', hair: '#241f21', female: true, dress: true, hairStyle: 'bob', head: 'hat_mage' },
    specs: {
      damage: {
        label: 'Damage (Frost)', mult: 1.0, weapon: 'staff', weaponLabel: 'Frost Staff', wt: '#69ccf0', shield: '', st: '#ffffff',
        castColor: '#69ccf0', autoVfx: 'projectiles/ice-shard',
        abilities: {
          Q: { name: 'Frostbolt', type: 'hit', dmg: 80, cd: 3.0, vfx: 'ice/snowball-impact', icon: [5, 2], desc: 'Chilling frost bolt launched from 480 px range.' },
          W: { name: 'Counterspell', type: 'interrupt', stun: 2.0, cd: 12.0, vfx: 'ice/freeze-encase', icon: [9, 2], desc: 'Freezes and interrupts the boss cast from range.' },
          E: { name: 'Ice Barrier', type: 'shield', dur: 5.0, cd: 14.0, vfx: 'ice/ice-wall', icon: [3, 4], desc: 'Frozen shield reducing incoming damage by 50%.' },
          R: { name: 'Glacial Spike', type: 'hit', dmg: 230, cd: 18.0, vfx: 'ice/ice-spike', icon: [5, 2], desc: 'Colossal ice spike impaling the boss from range.' }
        }
      },
      fire: {
        label: 'Damage (Fire)', mult: 1.15, weapon: 'staff_fire', weaponLabel: 'Ruby Fire Staff', wt: '#ff8844', shield: '', st: '#ffffff',
        castColor: '#ff8844', autoVfx: 'fire/fireball-impact',
        abilities: {
          Q: { name: 'Fireball', type: 'hit', dmg: 90, cd: 3.0, vfx: 'fire/fireball-impact', icon: [4, 2], desc: 'Blazing fireball launched from 480 px range.' },
          W: { name: "Dragon's Breath", type: 'interrupt', dmg: 60, stun: 2.0, cd: 12.0, vfx: 'explosions/fire-nova', icon: [9, 2], desc: 'Fiery nova disorienting the boss for 2.0s.' },
          E: { name: 'Blazing Barrier', type: 'shield', dur: 4.5, cd: 14.0, vfx: 'status/burning-aura', icon: [3, 4], desc: 'Burning aura cutting incoming damage by 50%.' },
          R: { name: 'Pyroblast', type: 'hit', dmg: 255, cd: 20.0, vfx: 'fire/meteor-strike', icon: [4, 2], desc: 'Massive fiery meteor crashing from range.' }
        }
      }
    }
  }
};

function specOf(cid: string, spec: string): SpecDef {
  const cls = GAME_CLASSES[cid] || GAME_CLASSES.warrior;
  return cls.specs[spec] || cls.specs[Object.keys(cls.specs)[0]];
}

const CLASS_ORDER = ['warrior', 'paladin', 'priest', 'mage'] as const;

// Shared sprite and tint caches (direct port of web/src/sprites.js)
const imgCache = new Map<string, HTMLImageElement>();
const tintCache = new Map<string, HTMLCanvasElement>();
const armorCache = new Map<string, HTMLCanvasElement>();
const fxCache = new Map<string, HTMLCanvasElement>();

function loadImg(url: string, onLoad?: () => void): HTMLImageElement {
  let im = imgCache.get(url);
  if (!im) {
    im = new Image();
    im.crossOrigin = 'anonymous'; // the canvas reads pixels of pictures from the media site
    im.src = url;
    if (onLoad) im.addEventListener('load', onLoad, { once: true });
    imgCache.set(url, im);
  }
  return im;
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function getTinted(url: string, mode: 'body' | 'item', tintHex: string, hairHex?: string): HTMLCanvasElement | null {
  const im = loadImg(url);
  if (!im.complete || !im.naturalWidth) return null;
  const key = `${url}|${mode}|${tintHex}|${hairHex || ''}`;
  if (tintCache.has(key)) return tintCache.get(key)!;

  const c = document.createElement('canvas');
  c.width = im.naturalWidth;
  c.height = im.naturalHeight;
  const g = c.getContext('2d')!;
  g.drawImage(im, 0, 0);
  const id = g.getImageData(0, 0, c.width, c.height);
  const d = id.data;
  const [tr, tg, tb] = hexToRgb(tintHex);
  const [hr, hg, hb] = hexToRgb(hairHex || '#ffffff');
  const tPeak = Math.max(0.001, Math.max(tr, tg, tb) / 255);

  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] === 0) continue;
    const r = d[i] / 255, gr = d[i + 1] / 255, b = d[i + 2] / 255;
    const mx = Math.max(r, gr, b), mn = Math.min(r, gr, b);
    const sat = mx > 0 ? (mx - mn) / mx : 0;

    if (mode === 'body') {
      if (sat < 0.2 && mx > 0.15 && mx < 0.8) {
        const amt = 0.9, boost = 1.6;
        d[i] = Math.round((r * (1 - amt) + Math.min(1, (tr / 255) * (mx / tPeak) * boost) * amt) * 255);
        d[i + 1] = Math.round((gr * (1 - amt) + Math.min(1, (tg / 255) * (mx / tPeak) * boost) * amt) * 255);
        d[i + 2] = Math.round((b * (1 - amt) + Math.min(1, (tb / 255) * (mx / tPeak) * boost) * amt) * 255);
      } else if (sat > 0.5 && mx > 0.2 && mx < 0.75 && r >= gr && gr >= b) {
        const amt = 0.9;
        d[i] = Math.round((r * (1 - amt) + Math.min(1, (hr / 255) * (mx / 0.55)) * amt) * 255);
        d[i + 1] = Math.round((gr * (1 - amt) + Math.min(1, (hg / 255) * (mx / 0.55)) * amt) * 255);
        d[i + 2] = Math.round((b * (1 - amt) + Math.min(1, (hb / 255) * (mx / 0.55)) * amt) * 255);
      }
    } else if (mode === 'item') {
      if (sat < 0.2 && mx > 0.3 && mx <= 1.0) {
        const amt = 0.85;
        d[i] = Math.round((r * (1 - amt) + Math.min(1, (tr / 255) * (mx / tPeak)) * amt) * 255);
        d[i + 1] = Math.round((gr * (1 - amt) + Math.min(1, (tg / 255) * (mx / tPeak)) * amt) * 255);
        d[i + 2] = Math.round((b * (1 - amt) + Math.min(1, (tb / 255) * (mx / tPeak)) * amt) * 255);
      }
    }
  }
  g.putImageData(id, 0, 0);
  tintCache.set(key, c);
  return c;
}

function armorSheet(url: string, hex: string, onLoad?: () => void): HTMLImageElement | HTMLCanvasElement | null {
  const im = loadImg(url, onLoad);
  if (!im.complete || !im.naturalWidth) return null;
  if (!hex) return im;
  const key = `${url}|${hex}`;
  if (armorCache.has(key)) return armorCache.get(key)!;
  const c = document.createElement('canvas');
  c.width = im.naturalWidth; c.height = im.naturalHeight;
  const g = c.getContext('2d')!;
  g.drawImage(im, 0, 0);
  const id = g.getImageData(0, 0, c.width, c.height), d = id.data;
  const [tr, tg, tb] = hexToRgb(hex);
  const peak = Math.max(0.001, Math.max(tr, tg, tb) / 255);
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const r = d[i] / 255, gr = d[i + 1] / 255, b = d[i + 2] / 255;
    const mx = Math.max(r, gr, b), mn = Math.min(r, gr, b);
    const sat = mx > 0 ? (mx - mn) / mx : 0;
    if (sat < 0.2 && mx > 0.15 && mx < 0.8) {
      const k = (mx / peak) * 1.6, amt = 0.9;
      d[i] = Math.round((r * (1 - amt) + Math.min(1, (tr / 255) * k) * amt) * 255);
      d[i + 1] = Math.round((gr * (1 - amt) + Math.min(1, (tg / 255) * k) * amt) * 255);
      d[i + 2] = Math.round((b * (1 - amt) + Math.min(1, (tb / 255) * k) * amt) * 255);
    }
  }
  g.putImageData(id, 0, 0);
  armorCache.set(key, c);
  return c;
}

function fxSheet(url: string, pal: string[] | null | undefined, onLoad?: () => void): HTMLImageElement | HTMLCanvasElement | null {
  const im = loadImg(url, onLoad);
  if (!im.complete || !im.naturalWidth) return null;
  if (!pal) return im;
  const key = `${url}|${pal.join('')}`;
  if (fxCache.has(key)) return fxCache.get(key)!;
  const c = document.createElement('canvas');
  c.width = im.naturalWidth; c.height = im.naturalHeight;
  const g = c.getContext('2d')!;
  g.drawImage(im, 0, 0);
  const id = g.getImageData(0, 0, c.width, c.height), d = id.data;
  const cols = pal.map(hexToRgb);
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    const col = lum >= 241 ? cols[2] : lum >= 225 ? cols[1] : cols[0];
    d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2];
  }
  g.putImageData(id, 0, 0);
  fxCache.set(key, c);
  return c;
}

// =============================================================
// Real Rigby2D Hero Renderer (ported from web/src/hero_renderer.js)
// =============================================================
const TINT_BODY_SLOTS = new Set(['body', 'dress', 'arm_L', 'arm_R', 'head', 'hair']);

class RigHeroEngine {
  rigby: any = null;
  skeletons: Record<string, any> = {};
  catalog: any = null;
  actors = new Map<string, any>();
  ready = false;

  async init(signal: AbortSignal) {
    const rigbyUrl = '../experiences/blog/sprite-gear/runtime/rigby2d/index.js';
    const [rigby, d, u, r, l, cat] = await Promise.all([
      import(rigbyUrl),
      fetch(`${RT}/rig/hero_down.json`, { signal }).then(res => res.json()),
      fetch(`${RT}/rig/hero_up.json`, { signal }).then(res => res.json()),
      fetch(`${RT}/rig/hero_right.json`, { signal }).then(res => res.json()),
      fetch(`${RT}/rig/hero_left.json`, { signal }).then(res => res.json()),
      fetch(`${RT}/rig/gear_catalog.json`, { signal }).then(res => res.json())
    ]);
    this.rigby = rigby;
    this.skeletons.down = rigby.readSkeletonJson(d, 'down').skeleton;
    this.skeletons.up = rigby.readSkeletonJson(u, 'up').skeleton;
    this.skeletons.right = rigby.readSkeletonJson(r, 'right').skeleton;
    this.skeletons.left = rigby.readSkeletonJson(l, 'left').skeleton;
    this.catalog = cat;

    for (const dir of ['down', 'up', 'right', 'left']) {
      const sk = this.skeletons[dir];
      const wSign = (dir === 'down' || dir === 'left') ? 1 : -1;
      const shScaleX = dir === 'right' ? 0.62 : dir === 'left' ? 0.68 : 1.0;
      const shXOff = (dir === 'down' || dir === 'right') ? 0.5 : -0.5;
      for (const slot of sk.slots) {
        for (const att of slot.attachments) {
          att._baseOffset = { ...att.offset };
        }
        if (slot.name === 'weapon') {
          for (const att of slot.attachments) {
            const fit = cat.weapons?.[att.name]?.fit;
            if (!fit) continue;
            const isStaff = att.name.startsWith('staff');
            // Staffs stay upright directly through hand_R so Priest and Mage visibly grip the pole.
            const ang = isStaff ? 0 : (fit.rot || 0) * wSign;
            const rad = (ang * Math.PI) / 180;
            const sc = fit.scale ?? 1;
            const gx = isStaff ? 0 : (fit.x || 0) * wSign * sc;
            const gy = (isStaff ? 4.5 : (fit.y || 0)) * sc;
            att.offset.x = gx * Math.cos(rad) - gy * Math.sin(rad);
            att.offset.y = gx * Math.sin(rad) + gy * Math.cos(rad);
            att.offset.rotation = ang;
            att.offset.scale_x = sc;
            att.offset.scale_y = sc;
          }
        } else if (slot.name === 'shield') {
          for (const att of slot.attachments) {
            const fit = cat.shields?.[att.name]?.fit;
            if (!fit) continue;
            att.offset.x = (fit.x || 0) + shXOff;
            att.offset.y = fit.y || 0;
            att.offset.rotation = fit.rot || 0;
            const sc = fit.scale ?? 1;
            att.offset.scale_x = sc * shScaleX;
            att.offset.scale_y = sc;
          }
        } else if (slot.name === 'helmet') {
          for (const att of slot.attachments) {
            const base = att._baseOffset || att.offset;
            const fit = cat.helmets?.[att.name]?.fit;
            if (!fit) continue;
            att.offset.x = base.x + (fit.x || 0);
            att.offset.y = base.y + (fit.y || 0);
            att.offset.rotation = base.rotation + (fit.rot || 0);
            const sc = fit.scale ?? 1;
            att.offset.scale_x = base.scale_x * sc;
            att.offset.scale_y = base.scale_y * sc;
          }
        }
      }
    }
    this.ready = true;

    // Preload all directional rig part images so left/right/up/down never flash untinted Warrior art
    const rigFiles = [
      'arm_sleeve', 'arm_sleeve_side', 'hand_fist', 'hair_bob', 'face_f', 'halo', 'hat_mage',
      'head_down', 'head_up', 'head_left', 'head_right',
      'dress_down', 'dress_up', 'dress_left', 'dress_right',
      'items/w_staff', 'items/w_staff_holy', 'items/w_staff_fire'
    ];
    for (const dir of ['down', 'up', 'left', 'right']) {
      for (let i = 0; i < 4; i++) rigFiles.push(`body_${dir}_${i}`);
    }
    for (const rf of rigFiles) loadImg(`${RT}/rig/parts/${rf}.webp`);
  }

  private resolveImg(slotName: string, att: any, armor: string, hair: string, wt: string, st: string) {
    const url = `${RT}/rig/parts/${att.image}.webp`;
    if (slotName === 'weapon') return (wt && wt.toLowerCase() !== '#ffffff' ? getTinted(url, 'item', wt) : loadImg(url));
    if (slotName === 'shield') return (st && st.toLowerCase() !== '#ffffff' ? getTinted(url, 'item', st) : loadImg(url));
    if (slotName === 'helmet') {
      if (att.name === 'hat_mage' || att.name === 'helm_plate') return getTinted(url, 'body', armor, hair);
      return loadImg(url);
    }
    if (slotName === 'face') return loadImg(url);
    if (TINT_BODY_SLOTS.has(slotName)) return getTinted(url, 'body', armor, hair);
    return loadImg(url);
  }

  draw(ctx: CanvasRenderingContext2D, opts: any) {
    if (!this.ready || !this.rigby) return;
    const {
      actorId = 'default', facing = 'down', action = 'idle', animT = 0, attacking = false,
      castProgress = 0, castColor = '#69ccf0',
      armor = '#c79c6e', hair = '#4d331f', female = false, dress = false, hairStyle = '',
      head = '', weapon = '', wt = '#ffffff', shield = '', st = '#ffffff'
    } = opts;
    const dirKey = this.skeletons[facing] ? facing : 'down';
    const sk = this.skeletons[dirKey];
    if (!sk) return;

    const isCasterStaff = typeof weapon === 'string' && weapon.startsWith('staff');

    const key = `${actorId}:${dirKey}`;
    let actor = this.actors.get(key);
    if (!actor) {
      actor = { dirKey: null, pose: null, state: new this.rigby.AnimationState(), lastAction: null, wasAttacking: false, lastTime: -1 };
      this.actors.set(key, actor);
    }
    if (!actor.pose || actor.dirKey !== dirKey) {
      actor.dirKey = dirKey;
      actor.pose = new this.rigby.Pose(sk);
      actor.lastAction = null;
      actor.lastTime = animT;
    }

    const dt = actor.lastTime < 0 ? 0.016 : Math.max(0, Math.min(0.08, animT - actor.lastTime));
    actor.lastTime = animT;

    const wantBase = action === 'walk' ? 'walk' : 'idle';
    if (actor.lastAction !== wantBase) {
      actor.state.play(sk, wantBase, true, 0.12);
      actor.lastAction = wantBase;
    }
    // Never play melee sword swing on staff casters; casters lift the staff and glow instead.
    if (!isCasterStaff && attacking && !actor.wasAttacking) {
      actor.state.setAnimation(sk, 1, 'attack', false, 0.05);
    }
    actor.wasAttacking = attacking;

    actor.state.update(sk, dt);
    actor.state.apply(sk, actor.pose);

    const wantSlot: Record<string, string | null> = {
      hair_back: null,
      dress: dress ? 'dress' : null,
      hair: (female && hairStyle && dirKey === 'down') ? `hair_${hairStyle}` : null,
      face: (female && dirKey === 'down') ? 'face_f' : null,
      helmet: head || null,
      weapon: weapon || null,
      shield: shield || null
    };
    for (let i = 0; i < sk.slots.length; i++) {
      const sname = sk.slots[i].name;
      if (sname in wantSlot) actor.pose.attachment[i] = wantSlot[sname];
    }

    const castWave = isCasterStaff && attacking ? Math.sin(Math.min(1, Math.max(0, castProgress)) * Math.PI) : 0;

    ctx.save();
    ctx.translate(0, 6.5);
    for (const i of actor.pose.drawOrder) {
      const slot = sk.slots[i];
      if (!slot) continue;
      const att = actor.pose.slotAttachment(sk, i);
      if (!att) continue;
      const img = this.resolveImg(slot.name, att, armor, hair, wt, st);
      if (!img || (img instanceof HTMLImageElement && (!img.complete || !img.naturalWidth))) continue;
      const m = actor.pose.attachmentWorld(sk, i, att);
      const w = att.width || (img as any).width || (img as any).naturalWidth;
      const h = att.height || (img as any).height || (img as any).naturalHeight;
      ctx.save();
      // Keep staff locked inside hand_R; during cast lift arm_R, weapon and hand_R together as one unit.
      if (isCasterStaff && castWave > 0 && (slot.name === 'arm_R' || slot.name === 'weapon' || slot.name === 'hand_R')) {
        ctx.translate(0, -castWave * 2.6);
      }
      ctx.transform(m.a, -m.b, -m.c, m.d, m.tx, -m.ty);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      // Keep female bob hair & face visible on left/right/up directions too (so Priest & Mage never look like Warrior)
      if (slot.name === 'head' && female && hairStyle && dirKey !== 'down') {
        const hairUrl = `${RT}/rig/parts/hair_${hairStyle}.webp`;
        const hImg = getTinted(hairUrl, 'body', armor, hair);
        if (hImg) {
          const hw = hImg.width, hh = hImg.height;
          ctx.drawImage(hImg, -hw / 2, -hh / 2 + 2, hw, hh);
        }
        if (dirKey === 'left' || dirKey === 'right') {
          const fImg = loadImg(`${RT}/rig/parts/face_f.webp`);
          if (fImg.complete && fImg.naturalWidth) {
            const dxFace = dirKey === 'right' ? 1.5 : -1.5;
            ctx.drawImage(fImg, -fImg.naturalWidth / 2 + dxFace, -fImg.naturalHeight / 2 + 3);
          }
        }
      }
      if (isCasterStaff && slot.name === 'weapon' && castWave > 0.05) {
        const tipY = -h / 2 + 4;
        const gr = ctx.createRadialGradient(0, tipY, 0.5, 0, tipY, 5.5 + castWave * 4.5);
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.4, castColor);
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(0, tipY, 5.5 + castWave * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }
}

function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class SpriteGearDemoController {
  private abort: AbortController | null = null;
  private headerAnimId: number | null = null;
  private arenaAnimId: number | null = null;
  private compositorAnimId: number | null = null;
  private rig = new RigHeroEngine();
  private sockets: any = null;
  private items: any = null;
  private pvfx: Record<string, { file: string; size: [number, number]; frames: Array<{ x: number; y: number; w: number; h: number; dx: number; dy: number; ms: number }> }> = {};

  // Unified CC0 pvfx-foundry packed-rect renderer (returns false when non-looping clip finishes)
  private drawPvfx(ctx: CanvasRenderingContext2D, label: string, tSec: number, cx: number, cy: number, targetBox: number, loop = false): boolean {
    const def = this.pvfx[label];
    if (!def || !def.frames.length) return false;
    const im = loadImg(`${RT}/pvfx/${def.file}`);
    let totalMs = 0;
    for (const f of def.frames) totalMs += (f.ms || 60);
    if (totalMs <= 0) return false;
    const tMs = tSec * 1000;
    if (!loop && tMs >= totalMs) return false;
    const curMs = loop ? (tMs % totalMs) : tMs;
    if (!im.complete || !im.naturalWidth) return true;
    let acc = 0;
    let fr = def.frames[def.frames.length - 1];
    for (const f of def.frames) {
      acc += (f.ms || 60);
      if (curMs < acc) { fr = f; break; }
    }
    if (fr.w <= 1 && fr.h <= 1) return true;
    const [sw, sh] = def.size;
    const sc = targetBox / Math.max(sw, sh);
    const ox = cx - (sw * sc) / 2;
    const oy = cy - (sh * sc) / 2;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, fr.x, fr.y, fr.w, fr.h, ox + fr.dx * sc, oy + fr.dy * sc, fr.w * sc, fr.h * sc);
    ctx.restore();
    return true;
  }

  cleanup() {
    if (this.abort) {
      this.abort.abort();
      this.abort = null;
    }
    if (this.headerAnimId !== null) { window.cancelAnimationFrame(this.headerAnimId); this.headerAnimId = null; }
    if (this.arenaAnimId !== null) { window.cancelAnimationFrame(this.arenaAnimId); this.arenaAnimId = null; }
    if (this.compositorAnimId !== null) { window.cancelAnimationFrame(this.compositorAnimId); this.compositorAnimId = null; }
  }

  // Exact port of tools/studio/gear_pipeline.js draw() used for Warrior (W1) & Paladin (P3) real sprites
  private drawRealSpriteHero(
    ctx: CanvasRenderingContext2D,
    sheet: string,
    idx: number,
    x: number,
    y: number,
    gear: { armor?: string; hair?: string; helm?: string; weapon?: string; wt?: string; shield?: string; st?: string; stay?: boolean },
    onLoad?: () => void
  ) {
    const S = this.sockets && this.sockets[sheet];
    if (!S || !this.items) return false;
    const f = S.frames[Math.max(0, Math.min(S.frames.length - 1, idx))];
    const shift = (sheet.startsWith('attack') && gear.stay && f.bcx != null) ? Math.round(S.fw / 2 - f.bcx) : 0;
    const ox = Math.round(x - S.pivot.x) + shift;
    const oy = Math.round(y - S.pivot.y);
    const behind = sheet.endsWith('_up');
    const bsh = f.bshift || [0, 0];

    const bodyUrl = `${RT}/body/${sheet}.webp`;
    const bodyImg = gear.hair
      ? getTinted(bodyUrl, 'body', gear.armor || '#c79c6e', gear.hair)
      : armorSheet(bodyUrl, gear.armor || '', onLoad);
    const handsUrl = `${RT}/real/${sheet}_hands.webp`;
    const handsImg = gear.hair
      ? getTinted(handsUrl, 'body', gear.armor || '#c79c6e', gear.hair)
      : loadImg(handsUrl, onLoad);
    const fistImg = loadImg(`${RT}/real/${sheet}_fist.webp`, onLoad);
    const customWeapon = gear.weapon && gear.weapon !== 'baked' ? this.items.weapons[gear.weapon] : null;
    const customShield = gear.shield && gear.shield !== 'baked' ? this.items.shields[gear.shield] : null;
    const fxImg = fxSheet(`${RT}/real/${sheet}_fx.webp`, customWeapon?.fx || null, onLoad);

    const drawSlice = (img: HTMLImageElement | HTMLCanvasElement | null, ddx = 0, ddy = 0) => {
      if (!img || (img instanceof HTMLImageElement && (!img.complete || !img.naturalWidth))) return;
      ctx.drawImage(img, f.sx, f.sy, S.fw, S.fh, ox + ddx, oy + ddy, S.fw, S.fh);
    };

    const drawShield = () => {
      if (!gear.shield) return;
      if (gear.shield === 'baked') {
        const url = `${RT}/real/${sheet}_shield.webp`;
        const im = (gear.st && gear.st.toLowerCase() !== '#ffffff' ? getTinted(url, 'item', gear.st) : null) || loadImg(url, onLoad);
        drawSlice(im);
        return;
      }
      const sh = f.shield;
      if (!customShield || !sh) return;
      const url = `${RT}/gear/${customShield.file}${behind ? '_back' : ''}.webp`;
      const im = (gear.st && gear.st.toLowerCase() !== '#ffffff' ? getTinted(url, 'item', gear.st) : null) || loadImg(url, onLoad);
      if (im instanceof HTMLImageElement && (!im.complete || !im.naturalWidth)) return;
      const iw = (im as any).width || (im as any).naturalWidth, ih = (im as any).height || (im as any).naturalHeight;
      const bw = sh.x1 - sh.x0 + 1, bh = sh.y1 - sh.y0 + 1;
      const k = Math.min(1, bw / iw, bh / ih);
      const dw = Math.max(1, Math.round(iw * k)), dh = Math.max(1, Math.round(ih * k));
      ctx.drawImage(im, ox + Math.round(sh.x0 + (bw - dw) / 2), oy + Math.round(sh.y0 + (bh - dh) / 2), dw, dh);
    };

    const drawWeapon = () => {
      if (!gear.weapon) return;
      if (gear.weapon === 'baked') {
        const url = `${RT}/real/${sheet}_sword.webp`;
        const im = (gear.wt && gear.wt.toLowerCase() !== '#ffffff' ? getTinted(url, 'item', gear.wt) : null) || loadImg(url, onLoad);
        drawSlice(im);
        return;
      }
      const sw = f.sword;
      if (!customWeapon || !sw) return;
      const url = `${RT}/gear/${customWeapon.file}.webp`;
      const im = (gear.wt && gear.wt.toLowerCase() !== '#ffffff' ? getTinted(url, 'item', gear.wt) : null) || loadImg(url, onLoad);
      if (im instanceof HTMLImageElement && (!im.complete || !im.naturalWidth)) return;
      const px = ox + sw.hx + 0.5, py = oy + sw.hy + 0.5, k = customWeapon.draw || 1;
      ctx.save();
      ctx.translate(px, py);
      if (Math.abs(sw.angle) >= 8) ctx.rotate((sw.angle * Math.PI) / 180);
      ctx.scale(k, k);
      if (customWeapon.kind === 'sword') {
        ctx.beginPath(); ctx.rect(-400, -800, 800, 800 + 2.5 / k); ctx.clip();
      }
      ctx.drawImage(im, -customWeapon.gx, -customWeapon.gy);
      ctx.restore();
    };

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (behind) { drawShield(); drawWeapon(); }
    drawSlice(bodyImg, bsh[0], bsh[1]);
    drawSlice(handsImg);
    if (!behind) {
      if (customWeapon) { drawWeapon(); drawSlice(fistImg); drawShield(); }
      else { drawShield(); drawWeapon(); }
    }
    drawSlice(fxImg);

    const hm = gear.helm && this.items.helmets[gear.helm];
    if (hm && f.head) {
      const url = `${RT}/gear/${hm.file}.webp`;
      const im = hm.tint && gear.armor ? (getTinted(url, 'body', gear.armor, '#4d331f') || loadImg(url, onLoad)) : loadImg(url, onLoad);
      if (!(im instanceof HTMLImageElement) || (im.complete && im.naturalWidth)) {
        const iw = (im as any).width || (im as any).naturalWidth, ih = (im as any).height || (im as any).naturalHeight;
        ctx.drawImage(im, Math.round(ox + f.head.cx - iw / 2 + 0.5), Math.round(oy + f.head.top + (hm.dy || 0)), iw, ih);
      }
    }
    ctx.restore();
    return true;
  }

  // Exact port of studio.js currentSprite() frame selector for Warrior & Paladin
  private pickRealSpriteFrame(facing: string, moving: boolean, attackT: number, attackDur: number, animT: number, customGear: boolean) {
    if (attackT > 0) {
      const sheet = `attack_${facing}`;
      const S = this.sockets?.[sheet];
      if (S) {
        const clip: number[] | null = customGear && S.clip ? S.clip : null;
        const n = clip ? clip.length : S.frames.length;
        const k = Math.min(n - 1, Math.floor((1 - attackT / attackDur) * n));
        return { sheet, idx: clip ? clip[k] : k };
      }
    }
    if (moving) {
      const sheet = `walk_${facing}`;
      const n = this.sockets?.[sheet]?.frames?.length || 1;
      return { sheet, idx: Math.floor(animT * 8) % n };
    }
    if (facing === 'up' || facing === 'down') {
      const sheet = `idle_${facing}`;
      const n = this.sockets?.[sheet]?.frames?.length || 1;
      return { sheet, idx: Math.floor(animT * 6) % n };
    }
    return { sheet: `walk_${facing}`, idx: 0 };
  }

  async init() {
    this.cleanup();
    this.abort = new AbortController();
    const { signal } = this.abort;

    const jsonEl = document.getElementById('sgSocketJson');
    let SOCKETS: any = null;
    let ITEMS: any = null;
    try {
      const [, sRes, gRes, pRes] = await Promise.all([
        this.rig.init(signal),
        fetch(`${RT}/real/sockets.json`, { signal }),
        fetch(`${RT}/real/gear.json`, { signal }),
        fetch(`${RT}/pvfx/catalog.json`, { signal })
      ]);
      if (!sRes.ok || !gRes.ok || !pRes.ok) throw new Error('Failed to load sockets.json / gear.json / pvfx catalog');
      const [sJson, gJson, pJson] = await Promise.all([sRes.json(), gRes.json(), pRes.json()]);
      if (signal.aborted) return;
      SOCKETS = sJson;
      ITEMS = gJson;
      this.sockets = SOCKETS;
      this.items = ITEMS;
      this.pvfx = pJson;
      this.rig.actors.clear();
      // Preload all directional body, hands, fist, and gear sheets so Paladin/Warrior never flash untinted frames
      for (const sh of ['idle_down', 'idle_up', 'walk_down', 'walk_up', 'walk_left', 'walk_right', 'attack_down', 'attack_up', 'attack_left', 'attack_right']) {
        loadImg(`${RT}/body/${sh}.webp`);
        loadImg(`${RT}/real/${sh}_hands.webp`);
        loadImg(`${RT}/real/${sh}_fist.webp`);
      }
      loadImg(`${RT}/body/die.webp`);
      for (const gf of ['sw1h_a17', 'greatsword', 'shield_kite_gold', 'shield_kite_gold_back']) {
        loadImg(`${RT}/gear/${gf}.webp`);
      }
    } catch (err: any) {
      if (err?.name === 'AbortError' || signal.aborted) return;
      if (jsonEl) jsonEl.textContent = `Load error: ${err?.message || err}`;
      return;
    }

    this.initHeaderShowcase(signal);
    this.initPlayableArena(signal);
    this.initStudioCompositor(signal, SOCKETS, ITEMS);
  }

  // 1. Header animated 4-class showcase (cycles Warrior -> Paladin -> Priest -> Mage like a GIF)
  private initHeaderShowcase(signal: AbortSignal) {
    const canvas = document.getElementById('sgHeaderShowcase') as HTMLCanvasElement | null;
    const nameEl = document.getElementById('sgHeaderClassName');
    const roleEl = document.getElementById('sgHeaderClassRole');
    const dots = [...document.querySelectorAll<HTMLButtonElement>('[data-sg-hclass]')];
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let classIdx = 0;
    let elapsed = 0;
    let cycleT = 0;
    let lastT = performance.now();

    const syncLabel = () => {
      const cls = GAME_CLASSES[CLASS_ORDER[classIdx]];
      if (nameEl) { nameEl.textContent = cls.name; nameEl.style.color = cls.color; }
      if (roleEl) roleEl.textContent = cls.role;
      dots.forEach((d, i) => d.classList.toggle('active', i === classIdx));
    };
    syncLabel();

    dots.forEach((dot, i) => dot.addEventListener('click', () => {
      classIdx = i;
      cycleT = 0;
      syncLabel();
    }, { signal }));

    const headerLoop = (now: number) => {
      if (signal.aborted) return;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      elapsed += dt;
      cycleT += dt;
      if (cycleT >= 2.4) {
        cycleT = 0;
        classIdx = (classIdx + 1) % CLASS_ORDER.length;
        syncLabel();
      }

      const cls = GAME_CLASSES[CLASS_ORDER[classIdx]];
      const specKey = Object.keys(cls.specs)[0];
      const sp = cls.specs[specKey];
      const lk = cls.look;

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Clean radial pedestal matching the class color
      const cx = canvas.width / 2, cy = canvas.height * 0.62;
      const grad = ctx.createRadialGradient(cx, cy - 22, 8, cx, cy - 10, 92);
      grad.addColorStop(0, `${cls.color}36`);
      grad.addColorStop(1, 'rgba(14, 22, 18, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Ground shadow & class ring
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath(); ctx.ellipse(cx, cy + 32, 46, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = cls.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(cx, cy + 30, 50, 16, 0, 0, Math.PI * 2); ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy - 6);
      ctx.scale(4.2, 4.2);
      if (cls.id === 'warrior' || cls.id === 'paladin') {
        const atkDur = 0.45;
        const atkT = (cycleT > 1.05 && cycleT < 1.05 + atkDur) ? (1.05 + atkDur - cycleT) : 0;
        const isPal = cls.id === 'paladin';
        const pick = this.pickRealSpriteFrame('down', false, atkT, atkDur, elapsed, isPal);
        this.drawRealSpriteHero(ctx, pick.sheet, pick.idx, 0, 6.5, {
          armor: lk.armor,
          hair: lk.hair,
          helm: '',
          weapon: isPal ? 'sw1h_a17' : 'baked',
          wt: sp.wt,
          shield: isPal ? 'shield_kite_gold' : 'baked',
          st: sp.st,
          stay: true
        });
      } else {
        const castDur = 0.65;
        const castProg = (cycleT > 1.0 && cycleT < 1.0 + castDur) ? (cycleT - 1.0) / castDur : 0;
        this.rig.draw(ctx, {
          actorId: `header_${cls.id}`,
          facing: 'down',
          action: 'idle',
          animT: elapsed,
          attacking: castProg > 0,
          castProgress: castProg,
          castColor: cls.id === 'priest' ? '#ffe680' : '#69ccf0',
          armor: lk.armor, hair: lk.hair, female: lk.female, dress: lk.dress,
          hairStyle: lk.hairStyle, head: lk.head,
          weapon: sp.weapon, wt: sp.wt, shield: sp.shield, st: sp.st
        });
      }
      ctx.restore();

      this.headerAnimId = window.requestAnimationFrame(headerLoop);
    };
    this.headerAnimId = window.requestAnimationFrame(headerLoop);
  }

  // 2. Full Playable 2D Raid Arena (ported from web/src/main.js, arena.js, boss.js, player.js + Spells menu)
  private initPlayableArena(signal: AbortSignal) {
    const wrap = document.getElementById('sg-arena-demo');
    const canvas = document.getElementById('sgArenaCanvas') as HTMLCanvasElement | null;
    const mmCanvas = document.getElementById('sgMinimap') as HTMLCanvasElement | null;
    if (!wrap || !canvas || !mmCanvas) return;
    const ctx = canvas.getContext('2d');
    const mmCtx = mmCanvas.getContext('2d');
    if (!ctx || !mmCtx) return;

    const timerEl = document.getElementById('sgTimer');
    const bossHpFill = document.getElementById('sgBossHpFill');
    const bossHpText = document.getElementById('sgBossHpText');
    const bossCastWrap = document.getElementById('sgBossCastWrap');
    const bossCastFill = document.getElementById('sgBossCastFill');
    const bossCastText = document.getElementById('sgBossCastText');
    const meterRows = document.getElementById('sgMeterRows');
    const classLabel = document.getElementById('sgClassLabel');
    const playerHpFill = document.getElementById('sgPlayerHpFill');
    const playerHpText = document.getElementById('sgPlayerHpText');
    const abilityBar = document.getElementById('sgAbilityBar');
    const spellTooltip = document.getElementById('sgSpellTooltip');
    const buffStrip = document.getElementById('sgBuffStrip');
    const centerMsg = document.getElementById('sgCenterMsg');
    const spellsBtn = document.getElementById('sgSpellsToggle');
    const spellsPanel = document.getElementById('sgSpellsMenu');
    const spellsClose = document.getElementById('sgSpellsClose');
    const spellsBody = document.getElementById('sgSpellsBody');
    const spellsMetaEl = document.getElementById('sgSpellsMeta');
    const previewCanvas = document.getElementById('sgClassPreviewCanvas') as HTMLCanvasElement | null;
    const previewCaption = document.getElementById('sgPreviewCaption');
    const specListEl = document.getElementById('sgSpecList');
    const pausedBadge = document.getElementById('sgPausedBadge');
    const confirmNoteEl = document.getElementById('sgConfirmNote');
    const classConfirmBtn = document.getElementById('sgClassConfirm');
    const classCancelBtn = document.getElementById('sgClassCancel');
    const spellsClassTabs = [...wrap.querySelectorAll<HTMLButtonElement>('[data-sg-spell-class]')];
    const restartBtn = document.getElementById('sgArenaRestart');
    const fullscreenBtn = document.getElementById('sgArenaFullscreen');
    const viewportEl = wrap.querySelector<HTMLElement>('.sg-game-viewport');

    const ARENA_R = 900;
    const RING_R = 780;
    const BOSS_START = { x: 0, y: -200 };
    const TANK_START = { x: 0, y: 200 };
    const RANGED_START = { x: 0, y: 310 };
    const SPEED = 190;
    const HERO_RADIUS = 16;
    const HERO_SCALE = 3.0;
    const MELEE_RANGE = 90;
    const RANGED_RANGE = 480;
    const RANGED_MIN_GAP = 210;
    const SIZE_BOSS = 320;
    const CYCLE = ['cleave', 'cleave', 'shock'] as const;

    // Build deterministic procedural arena (identical to web/src/arena.js)
    const obstacles: Array<{ x: number; y: number; r: number; shadow: number }> = [];
    const arenaProps: Array<any> = [];
    const fireflies: Array<{ x: number; y: number; phase: number; speed: number }> = [];
    const mossSpots: Array<{ x: number; y: number; r: number }> = [];

    const rngMoss = makeRng(11);
    for (let i = 0; i < 85; i++) {
      const a = rngMoss() * Math.PI * 2, d = 640 + rngMoss() * (ARENA_R - 648);
      mossSpots.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: 16 + rngMoss() * 32 });
    }
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI * 2 * (i + 0.5)) / 4;
      const x = Math.cos(a) * (RING_R - 95), y = Math.sin(a) * (RING_R - 95);
      arenaProps.push({ kind: 'brazier', x, y, sc: 2.4, phase: i * 2 });
      obstacles.push({ x, y, r: 18, shadow: 27 });
    }
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * (i + 0.25)) / 8;
      const x = Math.cos(a) * (RING_R - 60), y = Math.sin(a) * (RING_R - 60);
      arenaProps.push({ kind: 'sprite', url: `${RT}/arena/sanctum_obelisk.webp`, x, y, sc: 2.6, flip: false });
      obstacles.push({ x, y, r: 16, shadow: 24 });
    }
    const rng = makeRng(42);
    let placed = 0, attempts = 0;
    while (placed < 26 && attempts < 3000) {
      attempts++;
      const x = (rng() * 2 - 1) * 640, y = (rng() * 2 - 1) * 640;
      const len = Math.hypot(x, y);
      if (len > 640 || len < 260) continue;
      if (Math.hypot(x - BOSS_START.x, y - BOSS_START.y) < 260) continue;
      if (Math.hypot(x - TANK_START.x, y - TANK_START.y) < 200) continue;
      if (obstacles.some(o => Math.hypot(o.x - x, o.y - y) < o.r + 54)) continue;
      arenaProps.push({ kind: 'rubble', x, y });
      obstacles.push({ x, y, r: 14, shadow: 21 });
      placed++;
    }
    arenaProps.push({ kind: 'sprite', url: `${RT}/arena/sanctum_ruin.webp`, x: -780, y: -760, sc: 4.2, flip: false });
    arenaProps.push({ kind: 'sprite', url: `${RT}/arena/sanctum_ruin.webp`, x: 780, y: -760, sc: 4.2, flip: true });
    arenaProps.push({ kind: 'sprite', url: `${RT}/arena/sanctum_rock.webp`, x: -680, y: 820, sc: 3.6, flip: false });
    arenaProps.push({ kind: 'sprite', url: `${RT}/arena/sanctum_rock.webp`, x: 680, y: 820, sc: 3.6, flip: true });
    const rngR = makeRng(99);
    for (let i = 0; i < 42; i++) {
      const a = rngR() * Math.PI * 2, d = ARENA_R + 140 + rngR() * 420;
      const isRuin = i % 3 === 0;
      arenaProps.push({ kind: 'sprite', url: isRuin ? `${RT}/arena/sanctum_ruin.webp` : `${RT}/arena/sanctum_rock.webp`, x: Math.cos(a) * d, y: Math.sin(a) * d, sc: (isRuin ? 2.8 : 2.4) + rngR() * 0.8, flip: rngR() < 0.5 });
    }
    const rngF = makeRng(7);
    for (let i = 0; i < 140; i++) {
      const a = rngF() * Math.PI * 2, d = ARENA_R + 210 + rngF() * 480;
      arenaProps.push({ kind: 'sprite', url: rngF() < 0.5 ? `${RT}/arena/sanctum_tree_a.webp` : `${RT}/arena/sanctum_tree_b.webp`, x: Math.cos(a) * d, y: Math.sin(a) * d, sc: 3.3 + rngF() * 1.2, flip: rngF() < 0.5 });
    }
    for (let i = 0; i < 95; i++) {
      const a = rngF() * Math.PI * 2, d = ARENA_R + 95 + rngF() * 380;
      arenaProps.push({ kind: 'sprite', url: `${RT}/arena/sanctum_bush.webp`, x: Math.cos(a) * d, y: Math.sin(a) * d, sc: 2.0 + rngF(), flip: rngF() < 0.5 });
    }
    for (let i = 0; i < 40; i++) {
      const a = rngF() * Math.PI * 2, d = 150 + rngF() * 1100;
      fireflies.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, phase: rngF() * Math.PI * 2, speed: 0.7 + rngF() * 1.2 });
    }

    let state: any = null;
    let spellsOpen = false;
    let pendingClass = 'warrior';
    let pendingSpec = 'tank';
    let uiTime = 0;
    let rmbDown = false;
    let pointerInside = false;
    let lastOutcome = '';
    let lastBuffKey = '';
    let hoveredSlotKey: 'Q' | 'W' | 'E' | 'R' | null = null;

    const pushOut = (x: number, y: number, r: number) => {
      let px = x, py = y;
      for (const o of obstacles) {
        const dx = px - o.x, dy = py - o.y, minD = o.r + r, dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < minD) { px = o.x + (dx / dist) * minD; py = o.y + (dy / dist) * minD; }
      }
      return { x: px, y: py };
    };

    const attackRange = (cid: string) => GAME_CLASSES[cid].ranged ? RANGED_RANGE : MELEE_RANGE;

    const hideSpellTooltip = () => {
      hoveredSlotKey = null;
      spellTooltip?.classList.add('hidden');
    };

    const showSpellTooltip = (k: 'Q' | 'W' | 'E' | 'R') => {
      if (!spellTooltip || !state || spellsOpen) { hideSpellTooltip(); return; }
      hoveredSlotKey = k;
      const cls = GAME_CLASSES[state.player.classId];
      const sp = specOf(state.player.classId, state.player.spec);
      const a = sp.abilities[k];
      const typeLabel = a.type === 'interrupt' ? 'Interrupt' : a.type === 'shield' ? 'Shield -50%' : a.type === 'heal' ? 'Heal' : 'Damage';
      const rangeText = (a.type === 'shield' || a.type === 'heal') ? 'Self' : (cls.ranged ? `Ranged (${RANGED_RANGE} px)` : `Melee (${MELEE_RANGE} px)`);
      const effectText = a.type === 'hit'
        ? `${Math.round((a.dmg || 0) * sp.mult)} damage`
        : a.type === 'interrupt'
          ? `Interrupts cast, stuns ${a.stun}s${a.dmg ? ` + ${Math.round(a.dmg * sp.mult)} dmg` : ''}`
          : a.type === 'heal'
            ? `Restores +${a.heal || 260} HP`
            : `Reduces damage taken by 50% for ${a.dur}s`;
      const cdRem = state.player.cd[k];
      const cdLine = cdRem > 0 ? `Cooldown: ${cdRem.toFixed(1)}s remaining (${a.cd}s base)` : `Cooldown: ${a.cd}s`;
      spellTooltip.innerHTML = `
        <div class="sg-tt-head">
          <strong>${a.name}</strong>
          <span class="sg-spell-tag sg-tag-${a.type}">${typeLabel}</span>
        </div>
        <div class="sg-tt-meta"><span>Key ${k}</span><span>${rangeText}</span></div>
        <div class="sg-tt-effect">${effectText}</div>
        <p class="sg-tt-desc">${a.desc}</p>
        <div class="sg-tt-cd">${cdLine}</div>
      `;
      spellTooltip.classList.remove('hidden');
    };

    const buildAbilityBar = () => {
      if (!abilityBar || !state) return;
      const sp = specOf(state.player.classId, state.player.spec);
      abilityBar.innerHTML = (['Q', 'W', 'E', 'R'] as const).map(k => {
        const a = sp.abilities[k];
        return `<div class="sg-ab-slot" id="sg-ab-${k}" data-ab-key="${k}">
          <span class="sg-ab-key">${k}</span>
          <span class="sg-spell-ico" style="--ico-x:${a.icon[0]};--ico-y:${a.icon[1]}" aria-hidden="true"></span>
          <div class="sg-ab-cd"></div>
          <div class="sg-ab-name">${a.name}</div>
        </div>`;
      }).join('');
      abilityBar.querySelectorAll<HTMLElement>('.sg-ab-slot').forEach(el => {
        const key = el.dataset.abKey as 'Q' | 'W' | 'E' | 'R';
        el.addEventListener('pointerenter', () => showSpellTooltip(key));
        el.addEventListener('pointerleave', () => { if (hoveredSlotKey === key) hideSpellTooltip(); });
      });
    };

    const renderSpellsMenu = () => {
      if (!spellsBody || !state) return;
      const cls = GAME_CLASSES[pendingClass] || GAME_CLASSES[state.player.classId];
      const sp = specOf(cls.id, pendingSpec);
      pendingClass = cls.id;
      pendingSpec = cls.specs[pendingSpec] ? pendingSpec : Object.keys(cls.specs)[0];

      spellsClassTabs.forEach(t => t.classList.toggle('active', t.dataset.sgSpellClass === cls.id));
      if (previewCaption) { previewCaption.textContent = `${cls.name} - ${sp.label}`; previewCaption.style.color = cls.color; }
      if (pausedBadge) pausedBadge.classList.toggle('hidden', Boolean(state.outcome));
      if (spellsMetaEl) {
        const rangeLabel = cls.ranged ? `Ranged (${RANGED_RANGE} px)` : `Melee (${MELEE_RANGE} px)`;
        spellsMetaEl.innerHTML = `<div><span>Weapon</span><strong>${sp.weaponLabel}</strong></div><div><span>Range</span><strong>${rangeLabel}</strong></div><div><span>Auto-attack</span><strong>${Math.round(cls.autoDmg * sp.mult)} dmg / ${cls.autoInterval}s</strong></div>`;
      }
      if (specListEl) {
        specListEl.innerHTML = Object.entries(cls.specs).map(([sKey, sDef]) => {
          const on = sKey === pendingSpec;
          return `<button type="button" class="sg-spec-card${on ? ' active' : ''}" data-sg-spec="${sKey}">
            <div class="sg-spec-card-top"><strong>${sDef.label}</strong><span>${sDef.mult}×</span></div>
            <div class="sg-spec-card-sub">${sDef.weaponLabel}</div>
          </button>`;
        }).join('');
        specListEl.querySelectorAll<HTMLButtonElement>('[data-sg-spec]').forEach(btn => {
          btn.addEventListener('click', () => {
            pendingSpec = btn.dataset.sgSpec || Object.keys(cls.specs)[0];
            renderSpellsMenu();
          });
        });
      }

      const changed = pendingClass !== state.player.classId || pendingSpec !== state.player.spec;
      if (confirmNoteEl) {
        if (changed) {
          confirmNoteEl.textContent = state.outcome
            ? `Start a new fight as ${cls.name} (${sp.label}).`
            : `Switching to ${cls.name} (${sp.label}) restarts the fight.`;
        } else {
          confirmNoteEl.textContent = state.outcome
            ? `Fight ended. Pick another class or restart.`
            : `Fight paused. Select a class or resume.`;
        }
      }
      if (classConfirmBtn) {
        if (changed) classConfirmBtn.textContent = state.outcome ? 'Start Fight' : 'Switch & Restart Fight';
        else classConfirmBtn.textContent = state.outcome ? 'Restart Fight' : 'Resume Fight';
      }
      if (classCancelBtn) {
        classCancelBtn.classList.toggle('hidden', !changed);
      }

      const typeBadge = (t: string) => t === 'interrupt' ? 'Interrupt' : t === 'shield' ? 'Shield -50%' : t === 'heal' ? 'Heal' : 'Damage';
      spellsBody.innerHTML = (['Q', 'W', 'E', 'R'] as const).map(k => {
        const a = sp.abilities[k];
        const stat = a.type === 'hit'
          ? `${Math.round((a.dmg || 0) * sp.mult)} dmg`
          : a.type === 'interrupt'
            ? `Stun ${a.stun}s${a.dmg ? ` + ${Math.round(a.dmg * sp.mult)} dmg` : ''}`
            : a.type === 'heal'
              ? `+${a.heal || 260} HP`
              : `Shield ${a.dur}s`;
        return `<div class="sg-spell-row">
          <div class="sg-spell-lead">
            <span class="sg-spell-key-col">${k}</span>
            <span class="sg-spell-ico" style="--ico-x:${a.icon[0]};--ico-y:${a.icon[1]}" aria-hidden="true"></span>
          </div>
          <div class="sg-spell-info">
            <div class="sg-spell-top"><strong>${a.name}</strong><span class="sg-spell-tag sg-tag-${a.type}">${typeBadge(a.type)}</span></div>
            <p>${a.desc}</p>
          </div>
          <div class="sg-spell-meta"><span>${stat}</span><span>CD ${a.cd}s</span></div>
          <canvas class="sg-spell-vfx-preview" width="44" height="44" data-vfx="${a.vfx}" title="VFX preview: ${a.name}"></canvas>
        </div>`;
      }).join('');
    };

    const setSpellsOpen = (open: boolean, preselectClass?: string, preselectSpec?: string) => {
      spellsOpen = open;
      if (open) {
        rmbDown = false;
        hideSpellTooltip();
        const baseCls = preselectClass && GAME_CLASSES[preselectClass] ? preselectClass : (state?.player?.classId || 'warrior');
        const baseSpecKeys = Object.keys(GAME_CLASSES[baseCls].specs);
        pendingClass = baseCls;
        pendingSpec = (preselectSpec && GAME_CLASSES[baseCls].specs[preselectSpec])
          ? preselectSpec
          : (baseCls === state?.player?.classId ? state.player.spec : baseSpecKeys[0]);
        renderSpellsMenu();
      }
      spellsPanel?.classList.toggle('hidden', !open);
      spellsBtn?.classList.toggle('active', open);
    };

    const reset = (nextClassId?: string, nextSpec?: string) => {
      const prevCls = (nextClassId && GAME_CLASSES[nextClassId]) ? nextClassId : (state?.player?.classId || 'warrior');
      const specKeys = Object.keys(GAME_CLASSES[prevCls].specs);
      const prevSpec = (nextSpec && GAME_CLASSES[prevCls].specs[nextSpec])
        ? nextSpec
        : (state?.player?.classId === prevCls && GAME_CLASSES[prevCls].specs[state.player.spec] ? state.player.spec : specKeys[0]);
      const isRangedStart = GAME_CLASSES[prevCls].ranged;
      const startPos = isRangedStart ? RANGED_START : TANK_START;
      const isFs = viewportEl && document.fullscreenElement === viewportEl;
      lastOutcome = '';
      lastBuffKey = '';
      hideSpellTooltip();
      this.rig.actors.clear();
      if (viewportEl) viewportEl.style.setProperty('--elv-accent', GAME_CLASSES[prevCls].color);
      state = {
        fightTime: 0,
        outcome: '',
        zoom: isFs ? 0.78 : 0.50,
        cam: { x: 0, y: isRangedStart ? 40 : -40 },
        damage: {} as Record<string, number>,
        vfxList: [] as Array<{ x: number; y: number; file: string; scale: number; t: number; followHero?: boolean }>,
        projectiles: [] as Array<{ x0: number; y0: number; col: string; vfx: string; dmg: number; isCrit: boolean; source: string; t: number; dur: number; radius?: number }>,
        deathParticles: [] as Array<{ x: number; y: number; vx: number; vy: number; r: number; col: string; t: number; dur: number }>,
        floats: [] as Array<{ x: number; y: number; text: string; col: string; t: number }>,
        clickRings: [] as Array<{ x: number; y: number; col: string; t: number }>,
        pulseRings: [] as Array<{ x: number; y: number; maxR: number; col: string; t: number; dur: number }>,
        boss: { x: BOSS_START.x, y: BOSS_START.y, maxHp: 8000, hp: 8000, dead: false, deathT: 0, deathBurstDone: false, radius: 150, focused: true, stunT: 0, stunName: '', stunIcon: [7, 0] as [number, number], castT: 2.5, casting: false, castKind: '', castElapsed: 0, castDuration: 1.6, castPos: { x: 0, y: 200 }, cycleI: 0, animT: 0, attackAnimT: 0, flashT: 0 },
        player: { x: startPos.x, y: startPos.y, maxHp: 1000, hp: 1000, dead: false, deathT: 0, classId: prevCls, spec: prevSpec, facing: 'up', moveTarget: null as { x: number; y: number } | null, approach: false, focus: true, cd: { Q: 0, W: 0, E: 0, R: 0 } as Record<string, number>, shieldT: 0, shieldName: '', shieldIcon: [1, 4] as [number, number], healBuffT: 0, healBuffName: '', healBuffIcon: [9, 6] as [number, number], flashT: 0, autoT: 0.4, attackT: 0, attackDur: 0.36, animT: 0, moving: false, bolts: [] as Array<{ x0: number; y0: number; t: number; dur: number; col: string }> }
      };
      pendingClass = prevCls;
      pendingSpec = prevSpec;
      centerMsg?.classList.add('hidden');
      centerMsg?.classList.remove('sg-outcome-victory', 'sg-outcome-wipe');
      buildAbilityBar();
      if (spellsOpen) renderSpellsMenu();
    };

    const hitBoss = (source: string, amount: number, vfxFile: string, isCrit: boolean) => {
      const b = state.boss;
      if (b.dead || state.outcome) return;
      b.hp = Math.max(0, b.hp - amount);
      b.flashT = 0.12;
      state.damage[source] = (state.damage[source] || 0) + amount;
      if (vfxFile) state.vfxList.push({ x: b.x, y: b.y + 10, file: vfxFile, scale: 2.0, t: 0 });
      state.floats.push({ x: b.x + (Math.random() - 0.5) * 44, y: b.y - 45, text: `${Math.round(amount)}`, t: 0, col: isCrit ? '#ffd866' : '#ffffff' });
      if (b.hp <= 0) {
        b.dead = true;
        b.casting = false;
        b.stunT = 0;
        b.deathT = 0;
        b.deathBurstDone = false;
        state.outcome = 'victory';
        state.vfxList.push({ x: b.x, y: b.y + 10, file: 'explosions/implosion', scale: 2.8, t: 0 });
        state.pulseRings.push({ x: b.x, y: b.y + 20, maxR: 260, col: '#67e8f9', t: 0, dur: 0.7 });
      }
    };

    const castSpell = (k: 'Q' | 'W' | 'E' | 'R') => {
      if (!state || spellsOpen || state.outcome || state.player.dead || state.player.cd[k] > 0) return;
      const p = state.player, b = state.boss;
      const cls = GAME_CLASSES[p.classId], sp = specOf(p.classId, p.spec), a = sp.abilities[k];
      const inRange = !b.dead && Math.hypot(b.x - p.x, b.y - p.y) <= b.radius + attackRange(p.classId);
      let ok = false;
      if (a.type === 'hit') {
        if (inRange) {
          if (cls.ranged) {
            const boltCol = sp.castColor || (k === 'R' ? '#ff8c42' : cls.color);
            state.projectiles.push({ x0: p.x, y0: p.y - 16, col: boltCol, vfx: a.vfx, dmg: (a.dmg || 0) * sp.mult, isCrit: k === 'R', source: cls.name, t: 0, dur: 0.22 });
          } else {
            hitBoss(cls.name, (a.dmg || 0) * sp.mult, a.vfx, k === 'R');
            if (k === 'R') state.pulseRings.push({ x: b.x, y: b.y + 10, maxR: 155, col: '#fb923c', t: 0, dur: 0.42 });
          }
          ok = true;
        } else {
          state.floats.push({ x: p.x, y: p.y - 45, text: 'Out of range', t: 0, col: '#fca5a5' });
        }
      } else if (a.type === 'interrupt') {
        if (!b.dead) {
          if (cls.ranged && !inRange) {
            state.floats.push({ x: p.x, y: p.y - 45, text: 'Out of range', t: 0, col: '#fca5a5' });
          } else {
            const wasCast = b.casting;
            b.casting = false;
            b.castT = 4.0;
            b.stunT = Math.max(b.stunT, a.stun || 2.0);
            b.stunName = a.name;
            b.stunIcon = a.icon;
            if (cls.ranged) p.bolts.push({ x0: p.x, y0: p.y - 18, t: 0, dur: 0.24, col: sp.castColor || cls.color });
            if (a.dmg && inRange) hitBoss(cls.name, a.dmg * sp.mult, a.vfx, false);
            else state.vfxList.push({ x: b.x, y: b.y, file: a.vfx, scale: 2.3, t: 0 });
            state.pulseRings.push({ x: b.x, y: b.y + 10, maxR: 165, col: '#fde047', t: 0, dur: 0.45 });
            state.floats.push({ x: b.x, y: b.y - 80, text: wasCast ? 'INTERRUPTED!' : 'STUNNED', t: 0, col: '#fde047' });
            ok = true;
          }
        }
      } else if (a.type === 'shield') {
        p.shieldT = a.dur || 3.5;
        p.shieldName = a.name;
        p.shieldIcon = a.icon;
        state.vfxList.push({ x: p.x, y: p.y, file: a.vfx, scale: 1.65, t: 0, followHero: true });
        state.pulseRings.push({ x: p.x, y: p.y + 12, maxR: 85, col: '#7dd3fc', t: 0, dur: 0.4 });
        state.floats.push({ x: p.x, y: p.y - 45, text: 'SHIELD -50%', t: 0, col: '#7dd3fc' });
        ok = true;
      } else if (a.type === 'heal') {
        const amt = a.heal || 260;
        p.hp = Math.min(p.maxHp, p.hp + amt);
        p.healBuffT = 3.0;
        p.healBuffName = a.name;
        p.healBuffIcon = a.icon;
        state.vfxList.push({ x: p.x, y: p.y, file: a.vfx, scale: 1.65, t: 0, followHero: true });
        state.pulseRings.push({ x: p.x, y: p.y + 12, maxR: 85, col: '#4ade80', t: 0, dur: 0.4 });
        state.floats.push({ x: p.x, y: p.y - 45, text: `+${amt} HP`, t: 0, col: '#4ade80' });
        ok = true;
      }
      if (ok) {
        p.cd[k] = a.cd;
        p.attackT = p.attackDur;
      }
    };

    const confirmClassSelection = () => {
      if (!state) return;
      const changed = pendingClass !== state.player.classId || pendingSpec !== state.player.spec;
      setSpellsOpen(false);
      if (changed || state.outcome) {
        reset(pendingClass, pendingSpec);
      }
    };

    const requestClassSwitch = (cid: string) => {
      if (!GAME_CLASSES[cid] || !state) return;
      if (spellsOpen) {
        pendingClass = cid;
        pendingSpec = Object.keys(GAME_CLASSES[cid].specs)[0];
        renderSpellsMenu();
        return;
      }
      if (cid === state.player.classId) return;
      const fightActive = !state.outcome && (state.fightTime > 0.5 || state.boss.hp < state.boss.maxHp || state.player.hp < state.player.maxHp);
      if (fightActive) {
        setSpellsOpen(true, cid);
      } else {
        reset(cid, Object.keys(GAME_CLASSES[cid].specs)[0]);
      }
    };

    const cycleSpec = () => {
      if (!state) return;
      if (spellsOpen) {
        const keys = Object.keys(GAME_CLASSES[pendingClass].specs);
        pendingSpec = keys[(keys.indexOf(pendingSpec) + 1) % keys.length];
        renderSpellsMenu();
        return;
      }
      const keys = Object.keys(GAME_CLASSES[state.player.classId].specs);
      const nextSp = keys[(keys.indexOf(state.player.spec) + 1) % keys.length];
      const fightActive = !state.outcome && (state.fightTime > 0.5 || state.boss.hp < state.boss.maxHp || state.player.hp < state.player.maxHp);
      if (fightActive) {
        setSpellsOpen(true, state.player.classId, nextSp);
      } else {
        reset(state.player.classId, nextSp);
      }
    };

    const screenToWorld = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((clientX - rect.left) / rect.width) * canvas.width;
      const cy = ((clientY - rect.top) / rect.height) * canvas.height;
      return { x: (cx - canvas.width / 2) / state.zoom + state.cam.x, y: (cy - canvas.height / 2) / state.zoom + state.cam.y };
    };

    canvas.addEventListener('contextmenu', e => e.preventDefault(), { signal });
    wrap.addEventListener('pointerenter', () => { pointerInside = true; }, { signal });
    wrap.addEventListener('pointerleave', () => { pointerInside = false; rmbDown = false; }, { signal });

    canvas.addEventListener('mousedown', e => {
      canvas.focus({ preventScroll: true });
      if (spellsOpen) return;
      if (e.button !== 2 && e.button !== 0) return;
      if (e.button === 2) rmbDown = true;
      const wp = screenToWorld(e.clientX, e.clientY);
      const isRanged = GAME_CLASSES[state.player.classId].ranged;
      const clickedBoss = !state.boss.dead && Math.hypot(wp.x - state.boss.x, wp.y - state.boss.y) <= state.boss.radius + 45;
      if (clickedBoss) {
        state.player.focus = true;
        state.boss.focused = true;
        const distToBoss = Math.hypot(state.player.x - state.boss.x, state.player.y - state.boss.y);
        const maxRange = state.boss.radius + attackRange(state.player.classId) - (isRanged ? 36 : 14);
        // Ranged Mage & Priest stay at range if already within spell range, never running into melee
        state.player.approach = distToBoss > maxRange;
        state.player.moveTarget = null;
        state.clickRings.push({ x: state.boss.x, y: state.boss.y + 80, col: '#f87171', t: 0 });
      } else {
        state.player.approach = false;
        let targetPt = wp;
        if (!state.boss.dead && isRanged) {
          const minR = state.boss.radius + RANGED_MIN_GAP;
          const bx = wp.x - state.boss.x, by = wp.y - state.boss.y, bd = Math.hypot(bx, by);
          if (bd < minR) {
            const ux = bd > 0.001 ? bx / bd : 0;
            const uy = bd > 0.001 ? by / bd : 1;
            targetPt = { x: state.boss.x + ux * minR, y: state.boss.y + uy * minR };
          }
        }
        state.player.moveTarget = targetPt;
        state.clickRings.push({ x: targetPt.x, y: targetPt.y, col: '#4ade80', t: 0 });
      }
    }, { signal });
    window.addEventListener('mouseup', e => { if (e.button === 2) rmbDown = false; }, { signal });
    window.addEventListener('mousemove', e => {
      if (!spellsOpen && rmbDown && !state.player.approach) {
        let wp = screenToWorld(e.clientX, e.clientY);
        if (!state.boss.dead && GAME_CLASSES[state.player.classId].ranged) {
          const minR = state.boss.radius + RANGED_MIN_GAP;
          const bx = wp.x - state.boss.x, by = wp.y - state.boss.y, bd = Math.hypot(bx, by);
          if (bd < minR) {
            const ux = bd > 0.001 ? bx / bd : 0;
            const uy = bd > 0.001 ? by / bd : 1;
            wp = { x: state.boss.x + ux * minR, y: state.boss.y + uy * minR };
          }
        }
        state.player.moveTarget = wp;
      }
    }, { signal });
    canvas.addEventListener('wheel', e => {
      if (document.activeElement !== canvas) return;
      e.preventDefault();
      state.zoom = Math.max(0.35, Math.min(1.2, state.zoom * (e.deltaY < 0 ? 1.08 : 0.92)));
    }, { passive: false, signal });

    const toggleFullscreen = () => {
      if (!viewportEl) return;
      if (document.fullscreenElement === viewportEl) {
        document.exitFullscreen().catch(() => {});
      } else {
        viewportEl.requestFullscreen?.().catch(() => {});
      }
    };
    const syncFullscreenIcon = () => {
      if (!fullscreenBtn || !viewportEl) return;
      const isFs = document.fullscreenElement === viewportEl;
      fullscreenBtn.innerHTML = isFs ? '<i class="fa-solid fa-compress"></i>' : '<i class="fa-solid fa-expand"></i>';
      fullscreenBtn.title = isFs ? 'Exit Fullscreen (Esc)' : 'Fullscreen (F)';
      if (state) state.zoom = isFs ? 0.78 : 0.50;
    };
    document.addEventListener('fullscreenchange', syncFullscreenIcon, { signal });
    fullscreenBtn?.addEventListener('click', toggleFullscreen, { signal });

    // Real keyboard controls (Q/W/E/R, 1-4, Tab, C for Classes, F for Fullscreen, Esc to resume)
    window.addEventListener('keydown', e => {
      const activeInWrap = wrap.contains(document.activeElement) || pointerInside || document.fullscreenElement === viewportEl;
      if (!activeInWrap) return;
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
      if (e.key === 'Enter' && spellsOpen) { e.preventDefault(); confirmClassSelection(); return; }
      if (e.key === 'Enter' && state.outcome) { e.preventDefault(); reset(); return; }
      const k = e.key.toUpperCase();
      if (k === 'C') { e.preventDefault(); setSpellsOpen(!spellsOpen); return; }
      if (k === 'F') { e.preventDefault(); toggleFullscreen(); return; }
      if (e.key === 'Escape' && spellsOpen) { e.preventDefault(); setSpellsOpen(false); return; }
      const classMap: Record<string, string> = { '1': 'warrior', '2': 'paladin', '3': 'priest', '4': 'mage' };
      if (classMap[e.key]) { e.preventDefault(); requestClassSwitch(classMap[e.key]); return; }
      if (e.key === 'Tab') { e.preventDefault(); cycleSpec(); return; }
      if (spellsOpen) return;
      if (k === 'Q' || k === 'W' || k === 'E' || k === 'R') { e.preventDefault(); castSpell(k); }
    }, { signal });

    spellsBtn?.addEventListener('click', () => setSpellsOpen(!spellsOpen), { signal });
    spellsClose?.addEventListener('click', () => setSpellsOpen(false), { signal });
    classCancelBtn?.addEventListener('click', () => setSpellsOpen(false), { signal });
    classConfirmBtn?.addEventListener('click', confirmClassSelection, { signal });
    spellsClassTabs.forEach(t => t.addEventListener('click', () => requestClassSwitch(t.dataset.sgSpellClass || 'warrior'), { signal }));
    restartBtn?.addEventListener('click', () => { setSpellsOpen(false); reset(); }, { signal });

    reset();
    let lastT = performance.now();

    const arenaLoop = (now: number) => {
      if (signal.aborted) return;
      const rawDt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      uiTime += rawDt;
      const dt = spellsOpen ? 0 : rawDt;

      const p = state.player, b = state.boss;
      const cls = GAME_CLASSES[p.classId], sp = specOf(p.classId, p.spec), lk = cls.look;

      if (!state.outcome) state.fightTime += dt;
      if (p.dead) p.deathT += dt;
      if (b.dead) {
        b.deathT += dt;
        if (!b.deathBurstDone && b.deathT >= 0.72) {
          b.deathBurstDone = true;
          state.vfxList.push({ x: b.x, y: b.y + 10, file: 'explosions/big-explosion', scale: 3.4, t: 0 });
          state.pulseRings.push({ x: b.x, y: b.y + 20, maxR: 340, col: '#a5f3fc', t: 0, dur: 0.75 });
          for (let i = 0; i < 28; i++) {
            const ang = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.25;
            const spd = 75 + Math.random() * 190;
            state.deathParticles.push({
              x: b.x + (Math.random() - 0.5) * 60,
              y: b.y + (Math.random() - 0.5) * 60,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 65,
              r: 4 + Math.random() * 6,
              col: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#67e8f9' : '#38bdf8',
              t: 0,
              dur: 0.9 + Math.random() * 0.6
            });
          }
        }
      }
      p.animT += dt;
      p.flashT = Math.max(0, p.flashT - dt);
      p.attackT = Math.max(0, p.attackT - dt);
      p.healBuffT = Math.max(0, p.healBuffT - dt);
      b.animT += dt;
      b.flashT = Math.max(0, b.flashT - dt);
      b.attackAnimT = Math.max(0, b.attackAnimT - dt);

      if (!p.dead && !state.outcome) {
        for (const k of ['Q', 'W', 'E', 'R']) p.cd[k] = Math.max(0, p.cd[k] - dt);
        p.shieldT = Math.max(0, p.shieldT - dt);

        // Smooth 360-degree movement (works cleanly on diagonals as well as cardinal directions)
        let dx = 0, dy = 0;
        if (p.approach && !b.dead) {
          const isRanged = cls.ranged;
          const reach = b.radius + attackRange(p.classId) - (isRanged ? 36 : 14);
          const ox = p.x - b.x, oy = p.y - b.y, dist = Math.hypot(ox, oy);
          if (dist > reach && dist > 0.001) {
            const tx = b.x + (ox / dist) * reach - p.x;
            const ty = b.y + (oy / dist) * reach - p.y;
            const td = Math.hypot(tx, ty);
            if (td > 2) { dx = tx / td; dy = ty / td; }
            else { p.approach = false; }
          } else { p.approach = false; }
        } else if (p.moveTarget) {
          const tx = p.moveTarget.x - p.x, ty = p.moveTarget.y - p.y;
          const td = Math.hypot(tx, ty);
          if (td > 4) { dx = tx / td; dy = ty / td; }
          else { p.moveTarget = null; }
        }

        p.moving = (dx !== 0 || dy !== 0);
        if (p.moving) {
          let nx = p.x + dx * SPEED * dt, ny = p.y + dy * SPEED * dt;
          const len = Math.hypot(nx, ny), lim = ARENA_R - 24;
          if (len > lim) { nx = (nx / len) * lim; ny = (ny / len) * lim; }
          const pushed = pushOut(nx, ny, HERO_RADIUS);
          nx = pushed.x; ny = pushed.y;
          if (!b.dead) {
            const bx = nx - b.x, by = ny - b.y, bd = Math.hypot(bx, by);
            const minB = cls.ranged ? (b.radius + RANGED_MIN_GAP) : (b.radius + HERO_RADIUS);
            if (bd < minB) {
              const ux = bd > 0.001 ? bx / bd : 0, uy = bd > 0.001 ? by / bd : 1;
              nx = b.x + ux * minB; ny = b.y + uy * minB;
              if (p.moveTarget && Math.hypot(p.moveTarget.x - b.x, p.moveTarget.y - b.y) <= minB + 6) p.moveTarget = null;
            }
          }
          p.x = nx; p.y = ny;
          // Hysteresis facing keeps 4-way sprite steady along diagonal paths
          const adx = Math.abs(dx), ady = Math.abs(dy);
          if (adx > ady * 1.15) p.facing = dx > 0 ? 'right' : 'left';
          else if (ady > adx * 1.15) p.facing = dy > 0 ? 'down' : 'up';
          else if (p.facing === 'left' || p.facing === 'right') p.facing = dx >= 0 ? 'right' : 'left';
          else p.facing = dy >= 0 ? 'down' : 'up';
        } else if ((p.attackT > 0 || p.focus) && !b.dead && Math.hypot(b.x - p.x, b.y - p.y) <= b.radius + attackRange(p.classId)) {
          const tx = b.x - p.x, ty = b.y - p.y;
          p.facing = Math.abs(tx) >= Math.abs(ty) ? (tx > 0 ? 'right' : 'left') : (ty > 0 ? 'down' : 'up');
        }

        // Auto-attack: melee hits immediately; ranged Mage & Priest fire magic bolts from up to 480 px
        p.autoT = Math.max(0, p.autoT - dt);
        if (!b.dead && Math.hypot(b.x - p.x, b.y - p.y) <= b.radius + attackRange(p.classId) && p.autoT <= 0) {
          p.autoT = cls.autoInterval;
          p.attackT = p.attackDur;
          if (cls.ranged) {
            const autoCol = sp.castColor || (sp.wt && sp.wt.toLowerCase() !== '#ffffff' ? sp.wt : cls.color);
            const autoVfx = sp.autoVfx || 'impacts/hit-spark';
            state.projectiles.push({
              x0: p.x, y0: p.y - 18, col: autoCol, vfx: autoVfx,
              dmg: cls.autoDmg * sp.mult, isCrit: false, source: cls.name,
              t: 0, dur: 0.24, radius: 13
            });
          } else {
            hitBoss(cls.name, cls.autoDmg * sp.mult, sp.autoVfx || 'impacts/hit-spark', false);
          }
        }
      }

      // Boss AI
      if (!b.dead && !state.outcome) {
        if (b.stunT > 0) {
          b.stunT = Math.max(0, b.stunT - dt);
        } else if (b.casting) {
          b.castElapsed += dt;
          if (b.castElapsed >= b.castDuration) {
            b.casting = false;
            b.attackAnimT = 0.38;
            const hit = b.castKind === 'cleave'
              ? Math.hypot(p.x - b.castPos.x, p.y - b.castPos.y) <= 120
              : Math.hypot(p.x - b.x, p.y - b.y) <= 380;
            if (hit) {
              const raw = b.castKind === 'cleave' ? 120 : 150;
              const dmg = p.shieldT > 0 ? Math.round(raw * 0.5) : raw;
              p.hp = Math.max(0, p.hp - dmg);
              p.flashT = 0.15;
              state.floats.push({ x: p.x, y: p.y - 45, text: `-${dmg}`, t: 0, col: '#f87171' });
              if (p.hp <= 0) {
                p.dead = true;
                p.deathT = 0;
                p.moving = false;
                p.shieldT = 0;
                p.healBuffT = 0;
                state.outcome = 'wipe';
                state.pulseRings.push({ x: p.x, y: p.y + 18, maxR: 75, col: '#f87171', t: 0, dur: 0.55 });
                state.vfxList.push({ x: p.x, y: p.y + 10, file: 'impacts/ground-slam', scale: 1.2, t: 0 });
              }
            }
          }
        } else {
          b.castT -= dt;
          if (b.castT <= 0) {
            b.castKind = CYCLE[b.cycleI % CYCLE.length];
            b.cycleI++;
            b.casting = true;
            b.castElapsed = 0;
            b.castPos = { x: p.x, y: p.y };
            b.castDuration = b.castKind === 'cleave' ? 1.6 : 2.4;
            b.castT = 4.0;
          }
        }
      }

      // Smooth camera follow (keeps both hero and boss framed below the top boss bar)
      const targetCamX = Math.max(-750, Math.min(750, p.x));
      const targetCamY = Math.max(-750, Math.min(650, p.y - 165));
      state.cam.x += (targetCamX - state.cam.x) * Math.min(1, dt * 8);
      state.cam.y += (targetCamY - state.cam.y) * Math.min(1, dt * 8);

      // Keep canvas resolution crisp on normal and fullscreen viewport resize
      if (canvas.clientWidth > 0 && canvas.clientHeight > 0 && (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight)) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
      }

      // Render world
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.scale(state.zoom, state.zoom);
      ctx.translate(-state.cam.x, -state.cam.y);

      const viewW = canvas.width / state.zoom, viewH = canvas.height / state.zoom;
      const fl = loadImg(`${RT}/arena/forest_floor.webp`);
      if (fl.complete && fl.naturalWidth) {
        ctx.save(); ctx.scale(2, 2);
        const pat = ctx.createPattern(fl, 'repeat');
        if (pat) { ctx.fillStyle = pat; ctx.fillRect((state.cam.x - viewW) / 2, (state.cam.y - viewH) / 2, viewW, viewH); }
        ctx.restore();
      } else {
        ctx.fillStyle = '#1b311c';
        ctx.fillRect(state.cam.x - viewW, state.cam.y - viewH, viewW * 2, viewH * 2);
      }

      const circle = (r: number, fill: string) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); };
      const strokeArc = (r: number, col: string, lw: number) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); };

      circle(ARENA_R + 120, 'rgba(0,0,0,0.28)');
      circle(ARENA_R + 88, '#3d4238'); circle(ARENA_R + 78, '#6b6e5c');
      circle(ARENA_R + 56, '#474d40'); circle(ARENA_R + 46, '#80806b');
      circle(ARENA_R + 24, '#525747'); circle(ARENA_R + 14, '#94917a');
      circle(ARENA_R, '#a6a187'); circle(600, '#9c9680'); circle(340, '#aba68c');
      ctx.strokeStyle = 'rgba(87, 89, 74, 0.55)'; ctx.lineWidth = 2;
      for (let i = 0; i < 36; i++) {
        const a = (Math.PI * 2 * i) / 36;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 130, Math.sin(a) * 130); ctx.lineTo(Math.cos(a) * ARENA_R, Math.sin(a) * ARENA_R); ctx.stroke();
      }
      for (const rr of [160, 340, 500, 620, 780]) strokeArc(rr, 'rgba(82, 84, 69, 0.72)', 2.5);
      ctx.fillStyle = 'rgba(56, 117, 46, 0.45)';
      for (const m of mossSpots) { ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill(); }
      strokeArc(560, 'rgba(107, 224, 245, 0.45)', 2); strokeArc(600, 'rgba(107, 224, 245, 0.32)', 1);
      for (let k = 0; k < 5; k++) circle(130 - k * 20, `rgba(64, 217, 255, ${0.09 + k * 0.04})`);
      strokeArc(132, 'rgba(115, 240, 255, 0.95)', 3); strokeArc(108, 'rgba(115, 240, 255, 0.65)', 1.5);
      ctx.strokeStyle = 'rgba(140, 245, 255, 0.9)'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 6; i++) {
        const a1 = (Math.PI * 2 * i) / 6, a2 = (Math.PI * 2 * (i + 2)) / 6;
        ctx.beginPath(); ctx.moveTo(Math.cos(a1) * 108, Math.sin(a1) * 108); ctx.lineTo(Math.cos(a2) * 108, Math.sin(a2) * 108); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      for (const o of obstacles) { ctx.beginPath(); ctx.ellipse(o.x + 6, o.y + 6, o.shadow, o.shadow * 0.45, 0, 0, Math.PI * 2); ctx.fill(); }

      // Move / focus click marker rings
      state.clickRings = state.clickRings.filter((cr: any) => {
        cr.t += dt;
        if (cr.t > 0.42) return false;
        const p0 = cr.t / 0.42;
        ctx.strokeStyle = cr.col;
        ctx.globalAlpha = 1 - p0;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(cr.x, cr.y, 12 + p0 * 24, 5 + p0 * 10, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        return true;
      });

      // Boss telegraph
      if (b.casting && !b.dead) {
        const pr = Math.min(1, b.castElapsed / b.castDuration);
        if (b.castKind === 'cleave') {
          ctx.fillStyle = `rgba(255, 50, 40, ${0.18 + 0.14 * pr})`;
          ctx.beginPath(); ctx.arc(b.castPos.x, b.castPos.y, 120, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(255, 90, 60, 0.9)'; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = 'rgba(255, 110, 80, 0.28)';
          ctx.beginPath(); ctx.arc(b.castPos.x, b.castPos.y, 120 * pr, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = `rgba(180, 70, 255, ${0.14 + 0.14 * pr})`;
          ctx.beginPath(); ctx.arc(b.x, b.y, 380, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(210, 120, 255, 0.9)'; ctx.lineWidth = 3; ctx.stroke();
          ctx.strokeStyle = 'rgba(235, 170, 255, 0.85)'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(b.x, b.y, 380 * pr, 0, Math.PI * 2); ctx.stroke();
        }
      }

      // Y-sort props, boss, player
      const drawables: Array<{ y: number; draw: () => void }> = arenaProps.map(pr => ({
        y: pr.y,
        draw: () => {
          if (pr.kind === 'brazier') {
            const sh = loadImg(`${RT}/arena/sanctum_brazier_sheet.webp`);
            if (!sh.complete || !sh.naturalWidth) return;
            const fw = sh.naturalWidth / 6, fh = sh.naturalHeight;
            const fi = (Math.floor(state.fightTime * 8.5) + pr.phase) % 6;
            ctx.save(); ctx.translate(pr.x, pr.y); ctx.scale(pr.sc, pr.sc);
            ctx.drawImage(sh, fi * fw, 0, fw, fh, -fw / 2, -fh, fw, fh); ctx.restore();
          } else if (pr.kind === 'sprite') {
            const im = loadImg(pr.url);
            if (!im.complete || !im.naturalWidth) return;
            ctx.save(); ctx.translate(pr.x, pr.y); ctx.scale(pr.flip ? -pr.sc : pr.sc, pr.sc);
            ctx.drawImage(im, -im.naturalWidth / 2, -im.naturalHeight); ctx.restore();
          } else if (pr.kind === 'rubble') {
            ctx.save(); ctx.translate(pr.x, pr.y);
            ctx.fillStyle = '#4e5248'; ctx.beginPath(); ctx.ellipse(0, -4, 14, 9, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#737768'; ctx.beginPath(); ctx.ellipse(-2, -6, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
        }
      }));

      if (!b.dead || b.deathT < 1.55) {
        drawables.push({
          y: b.y + 80,
          draw: () => {
            ctx.save(); ctx.translate(b.x, b.y);
            if (b.dead) {
              const dt0 = b.deathT;
              const fade = dt0 < 0.72 ? 1 : Math.max(0, 1 - (dt0 - 0.72) / 0.78);
              const shake = dt0 < 0.72 ? Math.sin(dt0 * 58) * 14 * (1 - dt0 * 0.4) : 0;
              const scBase = SIZE_BOSS / 50;
              const sx = dt0 < 0.72 ? scBase * (1 + Math.sin(dt0 * 32) * 0.06) : scBase * Math.max(0.08, fade);
              const sy = dt0 < 0.72 ? scBase * (1 - Math.sin(dt0 * 32) * 0.06) : scBase * Math.max(0.08, fade * 1.15);
              ctx.globalAlpha = fade;
              ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.beginPath(); ctx.ellipse(0, 125, 115 * fade, 36 * fade, 0, 0, Math.PI * 2); ctx.fill();
              const im = loadImg(`${RT}/boss/hit.webp`);
              if (im.complete && im.naturalWidth && fade > 0.02) {
                const fi = Math.floor(dt0 * 14) % 3;
                ctx.save();
                ctx.translate(shake, dt0 >= 0.72 ? (1 - fade) * -40 : 0);
                ctx.scale(sx, sy);
                ctx.filter = dt0 < 0.72 ? 'brightness(1.85) saturate(1.4)' : 'brightness(2.2)';
                ctx.drawImage(im, fi * 50, 0, 50, 50, -25, -25, 50, 50);
                ctx.restore();
              }
              ctx.restore();
              return;
            }
            ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.beginPath(); ctx.ellipse(0, 125, 115, 36, 0, 0, Math.PI * 2); ctx.fill();
            if (b.focused) { ctx.strokeStyle = 'rgba(255, 70, 70, 0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 125, 124, 40, 0, 0, Math.PI * 2); ctx.stroke(); }
            const isAtk = b.attackAnimT > 0;
            const im = loadImg(isAtk ? `${RT}/boss/hit.webp` : `${RT}/boss/idle.webp`);
            if (im.complete && im.naturalWidth) {
              const frames = isAtk ? 3 : 5, fi = Math.floor(b.animT * (isAtk ? 8 : 6)) % frames, sc = SIZE_BOSS / 50;
              ctx.save(); ctx.scale(sc, sc);
              if (b.flashT > 0) ctx.filter = 'brightness(1.5)';
              ctx.drawImage(im, fi * 50, 0, 50, 50, -25, -25, 50, 50); ctx.restore();
            }
            if (b.stunT > 0) {
              ctx.fillStyle = '#ffd84d'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
              ctx.fillText(`STUNNED (${b.stunT.toFixed(1)}s)`, 0, -172);
            }
            ctx.restore();
          }
        });
      }

      drawables.push({
        y: p.y + 40,
        draw: () => {
          ctx.save(); ctx.translate(p.x, p.y);
          const feetY = 7.0 * HERO_SCALE;
          ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(2, feetY + 2, p.dead ? 36 : 30, 10, 0, 0, Math.PI * 2); ctx.fill();
          if (!p.dead) {
            ctx.strokeStyle = cls.color; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, feetY, 32, 11, 0, 0, Math.PI * 2); ctx.stroke();
          }
          if (!p.dead && p.shieldT > 0) {
            ctx.fillStyle = 'rgba(128, 204, 255, 0.14)'; ctx.strokeStyle = 'rgba(153, 230, 255, 0.9)'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(0, feetY, 68, 25, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          ctx.save(); ctx.scale(HERO_SCALE, HERO_SCALE);
          if (p.dead) {
            if (cls.id === 'warrior' || cls.id === 'paladin') {
              const dieUrl = `${RT}/body/die.webp`;
              const dieImg = getTinted(dieUrl, 'body', lk.armor, lk.hair) || loadImg(dieUrl);
              if (!(dieImg instanceof HTMLImageElement) || (dieImg.complete && dieImg.naturalWidth)) {
                const fw = 73, fh = 49;
                const fi = Math.min(9, Math.floor(p.deathT * 10));
                ctx.drawImage(dieImg, fi * fw, 0, fw, fh, Math.round(-fw / 2), Math.round(6.5 - 38), fw, fh);
              }
            } else {
              const fallK = Math.min(1, p.deathT / 0.72);
              const ease = 1 - Math.pow(1 - fallK, 3);
              ctx.save();
              ctx.translate(ease * 4, ease * 8);
              ctx.rotate(ease * Math.PI * 0.48);
              ctx.filter = `brightness(${1 - ease * 0.28}) saturate(${1 - ease * 0.35})`;
              this.rig.draw(ctx, {
                actorId: `arena_player_${cls.id}_${p.spec}`, facing: 'down', action: 'idle',
                animT: 0, attacking: false, castProgress: 0,
                castColor: sp.castColor || cls.color,
                armor: lk.armor, hair: lk.hair, female: lk.female, dress: lk.dress,
                hairStyle: lk.hairStyle, head: lk.head, weapon: '', wt: sp.wt, shield: '', st: sp.st
              });
              ctx.restore();
            }
          } else if (cls.id === 'warrior' || cls.id === 'paladin') {
            const wId = sp.weapon;
            const sId = sp.shield;
            const customGear = (wId !== '' && wId !== 'baked') || (sId !== '' && sId !== 'baked');
            const pick = this.pickRealSpriteFrame(p.facing, p.moving, p.attackT, p.attackDur, p.animT, customGear);
            this.drawRealSpriteHero(ctx, pick.sheet, pick.idx, 0, 6.5, {
              armor: lk.armor,
              hair: lk.hair,
              helm: lk.head,
              weapon: wId,
              wt: sp.wt,
              shield: sId,
              st: sp.st,
              stay: true
            });
          } else {
            const castProg = p.attackT > 0 ? (1 - p.attackT / p.attackDur) : 0;
            this.rig.draw(ctx, {
              actorId: `arena_player_${cls.id}_${p.spec}`, facing: p.facing, action: p.moving ? 'walk' : 'idle',
              animT: p.animT, attacking: p.attackT > 0,
              castProgress: castProg,
              castColor: sp.castColor || (sp.wt && sp.wt.toLowerCase() !== '#ffffff' ? sp.wt : cls.color),
              armor: lk.armor, hair: lk.hair, female: lk.female, dress: lk.dress,
              hairStyle: lk.hairStyle, head: lk.head, weapon: sp.weapon, wt: sp.wt, shield: sp.shield, st: sp.st
            });
          }
          ctx.restore();
          ctx.restore();
        }
      });

      drawables.sort((a, b2) => a.y - b2.y);
      for (const item of drawables) item.draw();

      // Ranged instant arcane/holy beams (e.g. Silence / Counterspell)
      p.bolts = p.bolts.filter((bl: any) => {
        bl.t += dt;
        if (bl.t >= bl.dur || b.dead) return false;
        const alpha = 1 - bl.t / bl.dur;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = bl.col; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(bl.x0, bl.y0); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
        return true;
      });

      // Animated ranged spell & auto-attack projectiles flying to the boss and triggering their real VFX on impact
      state.projectiles = state.projectiles.filter((pr: any) => {
        pr.t += dt;
        const k = Math.min(1, pr.t / pr.dur);
        const px = pr.x0 + (b.x - pr.x0) * k;
        const py = pr.y0 + (b.y - pr.y0) * k;
        const tx = pr.x0 + (b.x - pr.x0) * Math.max(0, k - 0.25);
        const ty = pr.y0 + (b.y - pr.y0) * Math.max(0, k - 0.25);
        const rad = pr.radius || 18;
        ctx.save();
        ctx.strokeStyle = pr.col; ctx.lineWidth = rad * 0.4; ctx.lineCap = 'round'; ctx.globalAlpha = 0.72;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(px, py); ctx.stroke();
        ctx.globalAlpha = 1;
        const gr = ctx.createRadialGradient(px, py, 2, px, py, rad);
        gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, pr.col); gr.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        if (k >= 1) {
          hitBoss(pr.source, pr.dmg, pr.vfx, pr.isCrit);
          if (pr.isCrit) state.pulseRings.push({ x: b.x, y: b.y + 10, maxR: 155, col: pr.col, t: 0, dur: 0.42 });
          return false;
        }
        return true;
      });

      // Expanding spell pulse rings (interrupts, shields, big hits)
      state.pulseRings = state.pulseRings.filter((pr: any) => {
        pr.t += dt;
        if (pr.t >= pr.dur) return false;
        const k = pr.t / pr.dur;
        ctx.save();
        ctx.strokeStyle = pr.col; ctx.globalAlpha = 1 - k; ctx.lineWidth = 5 * (1 - k * 0.5);
        ctx.beginPath(); ctx.arc(pr.x, pr.y, 20 + pr.maxR * k, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        return true;
      });

      // Unified CC0 pvfx-foundry effect playback in the arena
      state.vfxList = state.vfxList.filter((v: any) => {
        v.t += dt;
        const vx = v.followHero ? p.x : v.x;
        const vy = v.followHero ? p.y : v.y;
        return this.drawPvfx(ctx, v.file, v.t, vx, vy, 118 * v.scale, false);
      });

      // Rising spirit embers during Boss death sequence
      state.deathParticles = state.deathParticles.filter((dp: any) => {
        dp.t += dt;
        if (dp.t >= dp.dur) return false;
        dp.x += dp.vx * dt;
        dp.y += dp.vy * dt;
        dp.vx *= Math.max(0, 1 - dt * 1.8);
        dp.vy -= 45 * dt;
        const a = 1 - dp.t / dp.dur;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = dp.col;
        ctx.beginPath();
        ctx.arc(dp.x, dp.y, dp.r * (0.4 + 0.6 * a), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      // Animate live Hero Model preview + unified VFX previews inside the open Classes menu
      if (spellsOpen) {
        if (previewCanvas) {
          const pctx = previewCanvas.getContext('2d');
          const pCls = GAME_CLASSES[pendingClass] || GAME_CLASSES.warrior;
          const pSp = specOf(pCls.id, pendingSpec);
          const pLk = pCls.look;
          if (pctx) {
            pctx.imageSmoothingEnabled = false;
            pctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
            const cx = previewCanvas.width / 2, cy = previewCanvas.height * 0.64;
            const gr = pctx.createRadialGradient(cx, cy - 16, 6, cx, cy - 8, 62);
            gr.addColorStop(0, `${pCls.color}38`);
            gr.addColorStop(1, 'rgba(11, 15, 23, 0)');
            pctx.fillStyle = gr;
            pctx.fillRect(0, 0, previewCanvas.width, previewCanvas.height);
            pctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
            pctx.beginPath(); pctx.ellipse(cx, cy + 22, 34, 10, 0, 0, Math.PI * 2); pctx.fill();
            pctx.strokeStyle = pCls.color; pctx.lineWidth = 2;
            pctx.beginPath(); pctx.ellipse(cx, cy + 20, 38, 12, 0, 0, Math.PI * 2); pctx.stroke();

            pctx.save();
            pctx.translate(cx, cy - 4);
            pctx.scale(3.4, 3.4);
            const cycle = uiTime % 2.4;
            if (pCls.id === 'warrior' || pCls.id === 'paladin') {
              const atkDur = 0.45;
              const atkT = (cycle > 1.1 && cycle < 1.1 + atkDur) ? (1.1 + atkDur - cycle) : 0;
              const customGear = (pSp.weapon !== '' && pSp.weapon !== 'baked') || (pSp.shield !== '' && pSp.shield !== 'baked');
              const pick = this.pickRealSpriteFrame('down', false, atkT, atkDur, uiTime, customGear);
              this.drawRealSpriteHero(pctx, pick.sheet, pick.idx, 0, 6.5, {
                armor: pLk.armor,
                hair: pLk.hair,
                helm: pLk.head,
                weapon: pSp.weapon,
                wt: pSp.wt,
                shield: pSp.shield,
                st: pSp.st,
                stay: true
              });
            } else {
              const castDur = 0.65;
              const castProg = (cycle > 1.0 && cycle < 1.0 + castDur) ? (cycle - 1.0) / castDur : 0;
              this.rig.draw(pctx, {
                actorId: `modal_${pCls.id}_${pendingSpec}`,
                facing: 'down', action: 'idle', animT: uiTime,
                attacking: castProg > 0, castProgress: castProg,
                castColor: pSp.castColor || pCls.color,
                armor: pLk.armor, hair: pLk.hair, female: pLk.female, dress: pLk.dress,
                hairStyle: pLk.hairStyle, head: pLk.head,
                weapon: pSp.weapon, wt: pSp.wt, shield: pSp.shield, st: pSp.st
              });
            }
            pctx.restore();
          }
        }
        if (spellsBody) {
          spellsBody.querySelectorAll<HTMLCanvasElement>('.sg-spell-vfx-preview').forEach(vc => {
            const vf = vc.dataset.vfx;
            if (!vf) return;
            const vctx = vc.getContext('2d');
            if (!vctx) return;
            vctx.clearRect(0, 0, vc.width, vc.height);
            this.drawPvfx(vctx, vf, uiTime, vc.width / 2, vc.height / 2, vc.width - 4, true);
          });
        }
      }

      // Floating combat text
      ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      state.floats = state.floats.filter((fl: any) => {
        fl.t += dt;
        if (fl.t > 0.85) return false;
        ctx.globalAlpha = 1 - fl.t / 0.85;
        ctx.fillStyle = '#000'; ctx.fillText(fl.text, fl.x + 1.5, fl.y - fl.t * 45 + 1.5);
        ctx.fillStyle = fl.col; ctx.fillText(fl.text, fl.x, fl.y - fl.t * 45);
        ctx.globalAlpha = 1;
        return true;
      });

      // Fireflies
      for (const ff of fireflies) {
        const a = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(state.fightTime * ff.speed + ff.phase));
        ctx.fillStyle = `rgba(185, 255, 130, ${a})`;
        ctx.beginPath(); ctx.arc(ff.x + Math.sin(state.fightTime * 0.7 + ff.phase) * 14, ff.y + Math.cos(state.fightTime * 0.9 + ff.phase) * 10, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Update HUD
      const m = Math.floor(state.fightTime / 60), s = Math.floor(state.fightTime % 60);
      if (timerEl) timerEl.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
      const bPct = Math.max(0, b.hp / b.maxHp) * 100;
      if (bossHpFill) bossHpFill.style.width = `${bPct}%`;
      if (bossHpText) bossHpText.textContent = `${Math.ceil(b.hp)} / ${b.maxHp} (${Math.ceil(bPct)}%)`;
      if (bossCastWrap && bossCastFill && bossCastText) {
        if (b.casting && !b.dead) {
          bossCastWrap.classList.remove('hidden');
          bossCastFill.style.width = `${Math.min(100, (b.castElapsed / b.castDuration) * 100)}%`;
          bossCastText.textContent = b.castKind === 'cleave' ? 'Cleave (Move!)' : 'Shockwave (Run Out!)';
        } else {
          bossCastWrap.classList.add('hidden');
        }
      }

      const pPct = Math.max(0, p.hp / p.maxHp) * 100;
      if (playerHpFill) { playerHpFill.style.width = `${pPct}%`; playerHpFill.style.background = cls.color; }
      if (playerHpText) playerHpText.textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
      if (classLabel) { classLabel.textContent = `${cls.name} - ${sp.label}`; classLabel.style.color = cls.color; }

      for (const k of ['Q', 'W', 'E', 'R'] as const) {
        const slot = document.getElementById(`sg-ab-${k}`);
        if (!slot) continue;
        const rem = p.cd[k];
        slot.classList.toggle('on-cd', rem > 0);
        const cdEl = slot.querySelector('.sg-ab-cd');
        if (cdEl) cdEl.textContent = rem > 0 ? rem.toFixed(1) : '';
      }
      if (hoveredSlotKey && spellTooltip && !spellTooltip.classList.contains('hidden')) {
        const cdEl = spellTooltip.querySelector('.sg-tt-cd');
        const a = sp.abilities[hoveredSlotKey];
        const rem = p.cd[hoveredSlotKey];
        if (cdEl) cdEl.textContent = rem > 0 ? `Cooldown: ${rem.toFixed(1)}s remaining (${a.cd}s base)` : `Cooldown: ${a.cd}s`;
      }

      // WoW-style active spell effect countdowns next to the minimap
      if (buffStrip) {
        const activeBuffs: Array<{ id: string; kind: string; name: string; desc: string; icon: [number, number]; rem: number }> = [];
        if (p.shieldT > 0) {
          activeBuffs.push({ id: 'shield', kind: 'player', name: p.shieldName || 'Shield', desc: 'Reduces incoming damage by 50%.', icon: p.shieldIcon, rem: p.shieldT });
        }
        if (p.healBuffT > 0) {
          activeBuffs.push({ id: 'heal', kind: 'heal', name: p.healBuffName || 'Flash Heal', desc: 'Radiant holy healing light.', icon: p.healBuffIcon, rem: p.healBuffT });
        }
        if (b.stunT > 0 && !b.dead) {
          activeBuffs.push({ id: 'stun', kind: 'debuff', name: b.stunName || 'Stunned', desc: 'Boss stunned and cast interrupted.', icon: b.stunIcon, rem: b.stunT });
        }
        const bKey = activeBuffs.map(x => `${x.id}:${x.name}`).join('|');
        if (bKey !== lastBuffKey) {
          lastBuffKey = bKey;
          buffStrip.innerHTML = activeBuffs.map(bf => `
            <div class="sg-buff-item sg-buff-${bf.kind}" data-buff-id="${bf.id}" title="${bf.name} - ${bf.desc}">
              <span class="sg-spell-ico sg-buff-ico" style="--ico-x:${bf.icon[0]};--ico-y:${bf.icon[1]}" aria-hidden="true"></span>
              <span class="sg-buff-time" data-buff-time="${bf.id}">${bf.rem.toFixed(1)}s</span>
            </div>
          `).join('');
        } else {
          for (const bf of activeBuffs) {
            const tEl = buffStrip.querySelector(`[data-buff-time="${bf.id}"]`);
            if (tEl) tEl.textContent = `${bf.rem.toFixed(1)}s`;
          }
        }
      }

      if (meterRows) {
        const entries = Object.entries(state.damage).sort((a, b2) => (b2[1] as number) - (a[1] as number));
        const maxVal = Math.max(1, ...(entries.map(([, v]) => v as number)));
        const sec = Math.max(1, state.fightTime);
        meterRows.innerHTML = entries.map(([name, val]) => {
          const pct = Math.min(100, Math.round(((val as number) / maxVal) * 100));
          const rowCls = Object.values(GAME_CLASSES).find(c => c.name === name);
          const barCol = rowCls ? rowCls.color : '#f59e0b';
          return `<div class="sg-meter-row"><span class="sg-meter-bar" style="width:${pct}%;background:${barCol}38"></span><span class="sg-meter-lbl">${name}</span><span class="sg-meter-val">${Math.round((val as number) / sec)} DPS</span></div>`;
        }).join('') || '<div class="sg-meter-row"><span class="sg-meter-lbl">-</span><span class="sg-meter-val">0 DPS</span></div>';
      }

      // Square minimap (144x144) showing arena ring, obstacles, active telegraph, boss, and hero
      const mw = mmCanvas.width, mh = mmCanvas.height, mcx = mw / 2, mcy = mh / 2, mrad = mw * 0.43, msc = mrad / ARENA_R;
      mmCtx.fillStyle = '#151f17';
      mmCtx.fillRect(0, 0, mw, mh);
      mmCtx.fillStyle = '#2d372f';
      mmCtx.beginPath(); mmCtx.arc(mcx, mcy, mrad, 0, Math.PI * 2); mmCtx.fill();
      mmCtx.strokeStyle = 'rgba(166, 161, 135, 0.45)'; mmCtx.lineWidth = 1.5; mmCtx.stroke();
      mmCtx.strokeStyle = 'rgba(107, 224, 245, 0.35)'; mmCtx.lineWidth = 1;
      mmCtx.beginPath(); mmCtx.arc(mcx, mcy, mrad * 0.62, 0, Math.PI * 2); mmCtx.stroke();
      if (b.casting && !b.dead) {
        const tx = b.castKind === 'cleave' ? b.castPos.x : b.x;
        const ty = b.castKind === 'cleave' ? b.castPos.y : b.y;
        const tr = (b.castKind === 'cleave' ? 120 : 380) * msc;
        mmCtx.fillStyle = b.castKind === 'cleave' ? 'rgba(255, 70, 50, 0.32)' : 'rgba(180, 80, 255, 0.28)';
        mmCtx.beginPath(); mmCtx.arc(mcx + tx * msc, mcy + ty * msc, tr, 0, Math.PI * 2); mmCtx.fill();
      }
      mmCtx.fillStyle = '#7c8273';
      for (const o of obstacles) { mmCtx.beginPath(); mmCtx.arc(mcx + o.x * msc, mcy + o.y * msc, 1.6, 0, Math.PI * 2); mmCtx.fill(); }
      if (!b.dead) { mmCtx.fillStyle = '#ef4444'; mmCtx.beginPath(); mmCtx.arc(mcx + b.x * msc, mcy + b.y * msc, 4.5, 0, Math.PI * 2); mmCtx.fill(); }
      mmCtx.fillStyle = cls.color; mmCtx.beginPath(); mmCtx.arc(mcx + p.x * msc, mcy + p.y * msc, 3.6, 0, Math.PI * 2); mmCtx.fill();

      const readyOutcome = (state.outcome === 'victory' && b.deathT >= 1.55)
        ? 'victory'
        : (state.outcome === 'wipe' && p.deathT >= 1.15)
          ? 'wipe'
          : '';
      if (centerMsg && readyOutcome !== lastOutcome) {
        lastOutcome = readyOutcome;
        centerMsg.classList.remove('sg-outcome-victory', 'sg-outcome-wipe');
        if (readyOutcome === 'victory') {
          centerMsg.classList.add('sg-outcome-victory');
          centerMsg.innerHTML = `<div class="sg-outcome-title">VICTORY</div>
            <div class="sg-outcome-sub">Sanctum Guardian Defeated</div>
            <button type="button" class="sg-outcome-btn" id="sgOutcomeRestart">Play Again</button>`;
          centerMsg.classList.remove('hidden');
          centerMsg.querySelector('#sgOutcomeRestart')?.addEventListener('click', () => reset(), { once: true });
        } else if (readyOutcome === 'wipe') {
          centerMsg.classList.add('sg-outcome-wipe');
          centerMsg.innerHTML = `<div class="sg-outcome-title">WIPE</div>
            <div class="sg-outcome-sub">You were defeated by Sanctum Guardian</div>
            <button type="button" class="sg-outcome-btn" id="sgOutcomeRestart">Try Again</button>`;
          centerMsg.classList.remove('hidden');
          centerMsg.querySelector('#sgOutcomeRestart')?.addEventListener('click', () => reset(), { once: true });
        } else {
          centerMsg.classList.add('hidden');
        }
      }

      this.arenaAnimId = window.requestAnimationFrame(arenaLoop);
    };
    this.arenaAnimId = window.requestAnimationFrame(arenaLoop);
  }

  // 3. Real Canvas 2D Studio Compositor (gear_pipeline.js logic)
  private initStudioCompositor(signal: AbortSignal, SOCKETS: any, ITEMS: any) {
    const root = document.getElementById('sg-live-demo');
    const canvas = document.getElementById('sgDemoCanvas') as HTMLCanvasElement | null;
    const jsonEl = document.getElementById('sgSocketJson');
    if (!root || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const state = {
      view: 'composed' as 'composed' | 'sockets' | 'layers',
      sheet: 'attack_down',
      armor: '#c79c6e',
      weapon: 'sw1h_a13',
      shield: 'shield_kite_gold',
      helm: false,
      playing: true,
      stepIdx: 2,
      lastTick: 0
    };

    const viewBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sg-view]')];
    const animBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-sg-anim]')];
    const swatches = [...root.querySelectorAll<HTMLButtonElement>('[data-sg-armor]')];
    const weaponSel = document.getElementById('sgWeaponSelect') as HTMLSelectElement | null;
    const shieldSel = document.getElementById('sgShieldSelect') as HTMLSelectElement | null;
    const helmToggle = document.getElementById('sgHelmToggle') as HTMLInputElement | null;
    const playBtn = document.getElementById('sgPlayPause') as HTMLButtonElement | null;
    const stepBtn = document.getElementById('sgStepFrame') as HTMLButtonElement | null;

    const currentFrameIndex = () => {
      const S = SOCKETS[state.sheet];
      const useClip = S.clip && (state.weapon !== 'baked' || state.shield !== 'baked');
      const listIndices: number[] = useClip ? S.clip : S.frames.map((_: any, i: number) => i);
      return listIndices[state.stepIdx % listIndices.length];
    };

    const drawCheckerBg = (c: CanvasRenderingContext2D, x0: number, y0: number, w: number, h: number, cell = 16) => {
      for (let y = y0; y < y0 + h; y += cell) {
        for (let x = x0; x < x0 + w; x += cell) {
          c.fillStyle = (((x - x0) / cell | 0) + ((y - y0) / cell | 0)) % 2 === 0 ? '#131c2e' : '#1b263b';
          c.fillRect(x, y, Math.min(cell, x0 + w - x), Math.min(cell, y0 + h - y));
        }
      }
    };

    const renderFrame = () => {
      const S = SOCKETS[state.sheet];
      const f = S.frames[currentFrameIndex()];
      const behind = state.sheet.endsWith('_up');
      const customWeapon = state.weapon && state.weapon !== 'baked' ? ITEMS.weapons[state.weapon] : null;
      const customShield = state.shield && state.shield !== 'baked' ? ITEMS.shields[state.shield] : null;
      const hm = state.helm ? ITEMS.helmets.helm_plate : null;

      if (jsonEl) {
        const swText = f.sword ? `{ hx: ${f.sword.hx}, hy: ${f.sword.hy}, angle: ${f.sword.angle}° }` : 'null';
        const shText = f.shield ? `[${f.shield.x0},${f.shield.y0}..${f.shield.x1},${f.shield.y1}] (${behind ? 'back' : 'front'})` : 'null';
        const fxText = (customWeapon?.fx || ['#d18357', '#ffe4c3', '#fff8f3']).join('  ');
        jsonEl.textContent = `frame:  ${state.sheet}[${f.frame}]\nsword:  ${swText}\nshield: ${shText}\nfx:     ${fxText}`;
      }

      ctx.imageSmoothingEnabled = false;
      drawCheckerBg(ctx, 0, 0, canvas.width, canvas.height, 16);

      const onLoad = () => renderFrame();
      const bodyImg = armorSheet(`${RT}/body/${state.sheet}.webp`, state.armor, onLoad);
      const handsImg = loadImg(`${RT}/real/${state.sheet}_hands.webp`, onLoad);
      const fistImg = loadImg(`${RT}/real/${state.sheet}_fist.webp`, onLoad);
      const bakedSwordImg = loadImg(`${RT}/real/${state.sheet}_sword.webp`, onLoad);
      const bakedShieldImg = loadImg(`${RT}/real/${state.sheet}_shield.webp`, onLoad);
      const fxImg = fxSheet(`${RT}/real/${state.sheet}_fx.webp`, customWeapon?.fx || null, onLoad);
      const weaponImg = customWeapon ? loadImg(`${RT}/gear/${customWeapon.file}.webp`, onLoad) : null;
      const shieldImg = customShield ? loadImg(`${RT}/gear/${customShield.file}${behind ? '_back' : ''}.webp`, onLoad) : null;
      const helmImg = hm ? loadImg(`${RT}/gear/${hm.file}.webp`, onLoad) : null;
      const bsh = f.bshift || [0, 0];

      const drawLayerSlice = (img: HTMLImageElement | HTMLCanvasElement | null, ox: number, oy: number, ddx = 0, ddy = 0) => {
        if (!img || (img instanceof HTMLImageElement && (!img.complete || !img.naturalWidth))) return;
        ctx.drawImage(img, f.sx, f.sy, S.fw, S.fh, ox + ddx, oy + ddy, S.fw, S.fh);
      };
      const drawShieldAt = (ox: number, oy: number) => {
        if (state.shield === 'baked') { drawLayerSlice(bakedShieldImg, ox, oy); return; }
        const sh = f.shield;
        if (!customShield || !sh || !shieldImg || !shieldImg.complete || !shieldImg.naturalWidth) return;
        const iw = shieldImg.naturalWidth, ih = shieldImg.naturalHeight;
        const bw = sh.x1 - sh.x0 + 1, bh = sh.y1 - sh.y0 + 1;
        const k = Math.min(1, bw / iw, bh / ih);
        const dw = Math.max(1, Math.round(iw * k)), dh = Math.max(1, Math.round(ih * k));
        ctx.drawImage(shieldImg, ox + Math.round(sh.x0 + (bw - dw) / 2), oy + Math.round(sh.y0 + (bh - dh) / 2), dw, dh);
      };
      const drawWeaponAt = (ox: number, oy: number) => {
        if (state.weapon === 'baked') { drawLayerSlice(bakedSwordImg, ox, oy); return; }
        const sw = f.sword;
        if (!customWeapon || !sw || !weaponImg || !weaponImg.complete || !weaponImg.naturalWidth) return;
        const px = ox + sw.hx + 0.5, py = oy + sw.hy + 0.5, k = customWeapon.draw || 1;
        ctx.save(); ctx.translate(px, py);
        if (Math.abs(sw.angle) >= 8) ctx.rotate((sw.angle * Math.PI) / 180);
        ctx.scale(k, k);
        if (customWeapon.kind === 'sword') { ctx.beginPath(); ctx.rect(-400, -800, 800, 800 + 2.5 / k); ctx.clip(); }
        ctx.drawImage(weaponImg, -customWeapon.gx, -customWeapon.gy);
        ctx.restore();
      };
      const drawHelmAt = (ox: number, oy: number) => {
        if (!hm || !f.head || !helmImg || !helmImg.complete || !helmImg.naturalWidth) return;
        const iw = helmImg.naturalWidth, ih = helmImg.naturalHeight;
        ctx.drawImage(helmImg, Math.round(ox + f.head.cx - iw / 2 + 0.5), Math.round(oy + f.head.top + (hm.dy || 0)), iw, ih);
      };

      if (state.view === 'layers') {
        const cells: Array<{ label: string; draw: (ox: number, oy: number) => void }> = [
          { label: '1. body + armor', draw: (ox, oy) => drawLayerSlice(bodyImg, ox, oy, bsh[0], bsh[1]) },
          { label: '2. weapon + fist', draw: (ox, oy) => { drawWeaponAt(ox, oy); drawLayerSlice(fistImg, ox, oy); } },
          { label: behind ? '3. shield_back + helm' : '3. shield + helm', draw: (ox, oy) => { drawShieldAt(ox, oy); drawHelmAt(ox, oy); } },
          { label: '4. fx (recolored)', draw: (ox, oy) => drawLayerSlice(fxImg, ox, oy) }
        ];
        const sc = S.fw > 64 ? 2.1 : 3.2;
        const shiftX = -S.fw / 2, shiftY = S.fw > 64 ? -S.fh * 0.56 : -S.fh * 0.52;
        cells.forEach((cell, i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const bx = 10 + col * 184, by = 10 + row * 138;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.78)'; ctx.fillRect(bx, by, 174, 128);
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)'; ctx.strokeRect(bx, by, 174, 128);
          ctx.save(); ctx.beginPath(); ctx.rect(bx + 1, by + 1, 172, 108); ctx.clip();
          ctx.translate(bx + 87, by + 58); ctx.scale(sc, sc); ctx.imageSmoothingEnabled = false;
          cell.draw(shiftX, shiftY); ctx.restore();
          ctx.fillStyle = '#fde68a'; ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.fillText(cell.label, bx + 8, by + 120);
        });
        return;
      }

      const scale = S.fw > 64 ? 3.8 : 5.2;
      const shiftInPlace = (state.sheet.startsWith('attack') && f.bcx != null) ? Math.round(S.fw / 2 - f.bcx) : 0;
      const ox = -S.pivot.x + shiftInPlace;
      const oy = -S.pivot.y + (S.fw > 64 ? 10 : 8);

      ctx.save();
      ctx.translate(canvas.width / 2, S.fw > 64 ? canvas.height * 0.58 : canvas.height * 0.64);
      ctx.scale(scale, scale);
      ctx.imageSmoothingEnabled = false;
      if (behind) { drawShieldAt(ox, oy); drawWeaponAt(ox, oy); }
      drawLayerSlice(bodyImg, ox, oy, bsh[0], bsh[1]);
      drawLayerSlice(handsImg, ox, oy);
      if (!behind) {
        if (customWeapon) { drawWeaponAt(ox, oy); drawLayerSlice(fistImg, ox, oy); drawShieldAt(ox, oy); }
        else { drawShieldAt(ox, oy); drawWeaponAt(ox, oy); }
      }
      drawLayerSlice(fxImg, ox, oy);
      drawHelmAt(ox, oy);

      if (state.view === 'sockets') {
        ctx.lineWidth = 1.6 / scale;
        if (f.head) { ctx.strokeStyle = '#facc15'; ctx.strokeRect(ox + f.head.cx - f.head.w / 2, oy + f.head.top, f.head.w, f.head.h); }
        if (f.shield) { ctx.strokeStyle = '#38bdf8'; ctx.strokeRect(ox + f.shield.x0, oy + f.shield.y0, f.shield.x1 - f.shield.x0 + 1, f.shield.y1 - f.shield.y0 + 1); }
        if (f.sword) {
          ctx.strokeStyle = '#f87171'; ctx.beginPath(); ctx.moveTo(ox + f.sword.gx, oy + f.sword.gy); ctx.lineTo(ox + f.sword.tx, oy + f.sword.ty); ctx.stroke();
          ctx.strokeStyle = '#4ade80'; ctx.beginPath(); ctx.arc(ox + f.sword.hx, oy + f.sword.hy, 2.2, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();
    };

    const compositorLoop = (ts: number) => {
      if (signal.aborted) return;
      const interval = state.sheet.startsWith('attack') ? 210 : 280;
      if (state.playing && ts - state.lastTick >= interval) {
        state.lastTick = ts;
        state.stepIdx++;
        renderFrame();
      }
      this.compositorAnimId = window.requestAnimationFrame(compositorLoop);
    };

    viewBtns.forEach(btn => btn.addEventListener('click', () => {
      state.view = btn.dataset.sgView as typeof state.view;
      viewBtns.forEach(b => { const on = b === btn; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
      renderFrame();
    }, { signal }));
    animBtns.forEach(btn => btn.addEventListener('click', () => {
      state.sheet = btn.dataset.sgAnim || 'attack_down';
      state.stepIdx = state.sheet === 'attack_down' ? 2 : 0;
      animBtns.forEach(b => b.classList.toggle('active', b === btn));
      renderFrame();
    }, { signal }));
    swatches.forEach(sw => sw.addEventListener('click', () => {
      state.armor = sw.dataset.sgArmor || '';
      swatches.forEach(b => b.classList.toggle('active', b === sw));
      renderFrame();
    }, { signal }));
    weaponSel?.addEventListener('change', () => { state.weapon = weaponSel.value; renderFrame(); }, { signal });
    shieldSel?.addEventListener('change', () => { state.shield = shieldSel.value; renderFrame(); }, { signal });
    helmToggle?.addEventListener('change', () => { state.helm = helmToggle.checked; renderFrame(); }, { signal });
    playBtn?.addEventListener('click', () => {
      state.playing = !state.playing;
      playBtn.innerHTML = state.playing ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
    }, { signal });
    stepBtn?.addEventListener('click', () => {
      state.playing = false;
      if (playBtn) playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      state.stepIdx++;
      renderFrame();
    }, { signal });

    renderFrame();
    this.compositorAnimId = window.requestAnimationFrame(compositorLoop);
  }
}
