// Switching the monitor on and off: the picture, the backlight and the colour of the power light

import * as THREE from 'three';
import { createTravel, makeControl, makeTarget, setGlow, type Behaviour } from '../behaviour.js';
import { createCanvas } from '../canvas.js';
import type { BuiltComponentPart } from '../modelTypes.js';

const STANDBY = 0xffa21f;

/** The picture of a desktop that the monitor shows */
function makeDesktopTexture(): THREE.CanvasTexture {
  const { canvas, context: ctx } = createCanvas(1024, 616);
  const sky = ctx.createLinearGradient(0, 0, 0, 616);
  sky.addColorStop(0, '#111111');
  sky.addColorStop(0.62, '#5b4b8a');
  sky.addColorStop(1, '#f17a3e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 616);
  ctx.fillStyle = '#ffd9a8';
  ctx.beginPath();
  ctx.arc(770, 380, 74, 0, Math.PI * 2);
  ctx.fill();
  const hill = (color: string, base: number, swell: number, shift: number) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 616);
    for (let x = 0; x <= 1024; x += 16) ctx.lineTo(x, base + Math.sin(x / 150 + shift) * swell);
    ctx.lineTo(1024, 616);
    ctx.fill();
  };
  hill('#3b2f5e', 470, 44, 1.2);
  hill('#241f40', 530, 30, 4);
  // A window
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.fillRect(90, 90, 430, 270);
  ctx.fillStyle = '#111111';
  ctx.fillRect(90, 90, 430, 46);
  ['#f17a3e', '#f4c20d', '#2fd67c'].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(116 + i * 28, 113, 8, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#9aa3b5';
  [350, 300, 370, 250, 330].forEach((width, i) => ctx.fillRect(120, 166 + i * 36, width, 13));
  // The bar at the bottom with the programs and the clock
  ctx.fillStyle = 'rgba(14, 13, 24, 0.82)';
  ctx.fillRect(0, 566, 1024, 50);
  ['#f17a3e', '#4f9dff', '#2fd67c', '#d92a82', '#e8edf5'].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(390 + i * 50, 577, 29, 29);
  });
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 24px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('10:30', 1000, 592);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** The lit picture that lies on the glass of the panel */
export function makeScreen(width: number, height: number) {
  const texture = makeDesktopTexture();
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  mesh.userData.screen = true;
  return { mesh, dispose: () => { texture.dispose(); material.dispose(); } };
}

/** The round power button with its symbol, on the lower edge of the frame */
export function addPowerButton(bezel: THREE.Group, x: number, y: number, face: THREE.Material, symbol: THREE.Material) {
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 24), face);
  cap.rotation.x = Math.PI / 2;
  cap.position.set(x, y, 0.036);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.005, 8, 24, Math.PI * 1.6), symbol);
  ring.rotation.z = Math.PI * 0.7;
  ring.position.set(x, y, 0.053);
  const stroke = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.032, 0.004), symbol);
  stroke.position.set(x, y + 0.019, 0.053);
  for (const mesh of [cap, ring, stroke]) {
    mesh.userData.power = true;
    bezel.add(mesh);
  }
}

export function monitorBehaviour(parts: BuiltComponentPart[], powerAt: THREE.Vector3): Behaviour {
  const meshes = parts.flatMap(part => part.meshes);
  const screen = meshes.find(mesh => mesh.userData.screen);
  const button = meshes.filter(mesh => mesh.userData.power);
  const light = meshes.filter(mesh => mesh.userData.powerLight);
  const backlight = (parts.find(part => part.id === 'mon-led-strip')?.meshes ?? [])
    .filter(mesh => (mesh.userData.baseEmissive ?? 0) !== 0);
  const bezel = parts.find(part => part.id === 'mon-bezel');
  const target = bezel ? makeTarget(bezel.group, 0.2, 0.16, 0.08, powerAt.x, powerAt.y, powerAt.z) : null;
  if (target) target.userData.power = true;

  const picture = createTravel(9, 1);
  let on = true;

  function show() {
    picture.goal = on ? 1 : 0;
    setGlow(backlight, on ? null : 0x000000);
    setGlow(light, on ? null : STANDBY, 1.1);
    for (const mesh of light) (mesh.material as THREE.MeshStandardMaterial).color.set(on ? 0xb8ffd8 : 0xffd9a0);
  }

  const control = makeControl({
    label: () => on
      ? { bg: 'Изключи монитора', en: 'Switch the monitor off' }
      : { bg: 'Включи монитора', en: 'Switch the monitor on' },
    lit: button,
    up: done => {
      if (!done) return;
      on = !on;
      show();
    },
  });

  return {
    targets: target ? [target] : [],
    find: hit => (hit.object.userData.power ? control : null),
    update(dt) {
      const moving = picture.step(dt);
      if (screen) {
        screen.userData.baseOpacity = picture.value;
        screen.visible = picture.value > 0.01;
      }
      return moving;
    },
  };
}
