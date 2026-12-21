import test from 'node:test';
import assert from 'node:assert/strict';
import { HARDWARE_DEVICES } from '../../../dist/tools/hardware/data/catalog.js';
import {
  assembledShare,
  clampExplosion,
  computeExplodedPosition,
  computePreviewCameraPlacement,
  easeExplode,
  filterComponents,
  getComponentById,
  getDeviceById,
  layoutCalloutLabels,
  stepComponent,
} from '../../../dist/tools/hardware/logic/hardware.js';

test('catalog defines all 7 requested hardware devices with unique IDs and valid bilingual metadata', () => {
  const ids = HARDWARE_DEVICES.map((d) => d.id);
  assert.deepEqual(ids, ['usb-flash', 'mouse', 'keyboard', 'monitor', 'printer', 'ram', 'motherboard']);

  const allCompIds = new Set<string>();
  for (const device of HARDWARE_DEVICES) {
    assert.ok(device.name.bg.length > 0 && device.name.en.length > 0);
    assert.ok(device.components.length >= 8, `${device.id} should have at least 8 parts`);
    device.components.forEach((comp, idx) => {
      assert.equal(comp.index, idx + 1, `${device.id} component indices should be sequential`);
      assert.ok(!allCompIds.has(comp.id), `duplicate component id ${comp.id}`);
      allCompIds.add(comp.id);
      assert.ok(comp.name.bg.length > 0 && comp.name.en.length > 0);
      assert.ok(comp.summary.bg.length > 0 && comp.summary.en.length > 0);
      assert.ok(comp.howItWorks.bg.length > 0 && comp.howItWorks.en.length > 0);
      assert.ok(comp.specs.length >= 2);
    });
  }
});

test('USB flash drive includes all key components shown in reference diagrams', () => {
  const usb = getDeviceById('usb-flash');
  assert.equal(usb.components.length, 13);
  const compIds = usb.components.map((c) => c.id);
  for (const expected of [
    'usb-shell',
    'usb-cap',
    'usb-shield',
    'usb-holder',
    'usb-pins',
    'usb-tvs',
    'usb-ldo',
    'usb-mlcc',
    'usb-crystal',
    'usb-controller',
    'usb-nand',
    'usb-led',
    'usb-pcb',
  ]) {
    assert.ok(compIds.includes(expected), `missing expected USB component ${expected}`);
  }
});

test('mouse, keyboard, and monitor catalogs match all 3D sub-components', () => {
  const mouse = getDeviceById('mouse');
  assert.equal(mouse.components.length, 16);
  for (const expected of [
    'mouse-buttons',
    'mouse-wheel',
    'mouse-dpi',
    'mouse-shell',
    'mouse-side',
    'mouse-switches',
    'mouse-mcu',
    'mouse-crystal',
    'mouse-pcb',
    'mouse-cable',
    'mouse-midframe',
    'mouse-lens',
    'mouse-sensor',
    'mouse-weight',
    'mouse-base',
    'mouse-screws',
  ]) {
    assert.ok(getComponentById(mouse, expected), `missing mouse component ${expected}`);
  }

  const kb = getDeviceById('keyboard');
  assert.equal(kb.components.length, 9);
  assert.ok(getComponentById(kb, 'kb-stabs'));

  const monitor = getDeviceById('monitor');
  assert.equal(monitor.components.length, 15);
  for (const expected of [
    'mon-bezel',
    'mon-lcd',
    'mon-diffuser',
    'mon-lgp',
    'mon-reflector',
    'mon-led-strip',
    'mon-chassis',
    'mon-motherboard',
    'mon-psu',
    'mon-io-board',
    'mon-cables',
    'mon-vesa',
    'mon-rear',
    'mon-stand-neck',
    'mon-stand-base',
  ]) {
    assert.ok(getComponentById(monitor, expected), `missing monitor component ${expected}`);
  }

  const ram = getDeviceById('ram');
  assert.equal(ram.components.length, 12);
  for (const expected of [
    'ram-hs-front',
    'ram-hs-rear',
    'ram-lightbar',
    'ram-leds',
    'ram-pad',
    'ram-dram',
    'ram-pmic',
    'ram-inductor',
    'ram-spd',
    'ram-mlcc',
    'ram-pins',
    'ram-pcb',
  ]) {
    assert.ok(getComponentById(ram, expected), `missing RAM component ${expected}`);
  }

  const board = getDeviceById('motherboard');
  assert.equal(board.components.length, 26);
  for (const expected of [
    'mb-shroud',
    'mb-io',
    'mb-vrm-hs',
    'mb-vrm',
    'mb-socket',
    'mb-cpu',
    'mb-dimm',
    'mb-ram',
    'mb-pcie',
    'mb-m2-hs',
    'mb-m2',
    'mb-ssd',
    'mb-chipset-hs',
    'mb-chipset',
    'mb-sata',
    'mb-power',
    'mb-bios',
    'mb-cmos',
    'mb-headers',
    'mb-fans',
    'mb-audio',
    'mb-network',
    'mb-ics',
    'mb-smd',
    'mb-debug',
    'mb-pcb',
  ]) {
    assert.ok(getComponentById(board, expected), `missing motherboard component ${expected}`);
  }
});

test('clampExplosion and easeExplode behave monotonically on [0, 1]', () => {
  assert.equal(clampExplosion(-0.5), 0);
  assert.equal(clampExplosion(1.8), 1);
  assert.equal(clampExplosion(Number.NaN), 0);
  assert.equal(easeExplode(0), 0);
  assert.equal(easeExplode(0.5), 0.5);
  assert.equal(easeExplode(1), 1);
  assert.ok(easeExplode(0.25) < 0.25);
  assert.ok(easeExplode(0.75) > 0.75);
});

test('computeExplodedPosition interpolates smoothly between base and offset', () => {
  const base = { x: 1, y: 2, z: 3 };
  const offset = { x: -2, y: 4, z: 0 };
  assert.deepEqual(computeExplodedPosition(base, offset, 0), base);
  assert.deepEqual(computeExplodedPosition(base, offset, 1), { x: -1, y: 6, z: 3 });
  assert.deepEqual(computeExplodedPosition(base, offset, 0.5), { x: 0, y: 4, z: 3 });
});

test('stepComponent wraps around cleanly in both directions', () => {
  const mouse = getDeviceById('mouse');
  const first = stepComponent(mouse, null, 1);
  assert.equal(first?.id, mouse.components[0].id);

  assert.ok(first);
  const prevFromFirst = stepComponent(mouse, first.id, -1);
  assert.equal(prevFromFirst?.id, mouse.components[mouse.components.length - 1].id);

  assert.ok(prevFromFirst);
  const nextFromLast = stepComponent(mouse, prevFromFirst.id, 1);
  assert.equal(nextFromLast?.id, mouse.components[0].id);

  assert.equal(getComponentById(mouse, 'mouse-sensor')?.id, 'mouse-sensor');
  assert.equal(getComponentById(mouse, 'non-existent'), null);
});

test('filterComponents matches Bulgarian, English, and index queries', () => {
  const usb = getDeviceById('usb-flash');
  const nandMatches = filterComponents(usb, 'NAND', 'bg');
  assert.equal(nandMatches.length, 1);
  assert.equal(nandMatches[0].id, 'usb-nand');

  const crystalMatches = filterComponents(usb, 'кварц', 'bg');
  assert.equal(crystalMatches.length, 1);
  assert.equal(crystalMatches[0].id, 'usb-crystal');

  const allMatches = filterComponents(usb, '   ', 'en');
  assert.equal(allMatches.length, usb.components.length);
});

test('layoutCalloutLabels separates overlapping pins within viewport bounds', () => {
  const layout = layoutCalloutLabels(
    [
      { id: 'a', index: 1, label: 'Part A', x: 500, y: 400, visible: true },
      { id: 'b', index: 2, label: 'Part B', x: 502, y: 401, visible: true },
      { id: 'off', index: 3, label: 'Hidden', x: 500, y: 400, visible: false },
    ],
    1440,
    900,
  );
  assert.equal(layout.length, 2);
  const dist = Math.hypot(layout[0].pinX - layout[1].pinX, layout[0].pinY - layout[1].pinY);
  assert.ok(dist >= 25, `expected separated pins, got dist=${dist}`);
});

test('computePreviewCameraPlacement scales distance proportionally to component dimensions and respects angle hints', () => {
  const tiny = computePreviewCameraPlacement({ x: 0, y: 0, z: 0 }, { x: 0.2, y: 0.1, z: 0.2 }, 16 / 9);
  const large = computePreviewCameraPlacement({ x: 0, y: 0, z: 0 }, { x: 4.0, y: 2.0, z: 4.0 }, 16 / 9);
  const tinyDist = Math.hypot(tiny.position.x, tiny.position.y, tiny.position.z);
  const largeDist = Math.hypot(large.position.x, large.position.y, large.position.z);
  assert.ok(tinyDist > 0.2 && tinyDist < 1.2, `expected tight zoom for tiny part, got ${tinyDist}`);
  assert.ok(largeDist > 6 && largeDist < 20, `expected proportional distance for large part, got ${largeDist}`);

  const rearView = computePreviewCameraPlacement(
    { x: 0, y: 1, z: 0 },
    { x: 1.7, y: 1.1, z: 0.3 },
    16 / 9,
    34,
    [152, 18],
  );
  assert.ok(rearView.position.z < 0, 'rear-facing hint should place camera on -Z side');
  assert.equal(rearView.target.y, 1);
});

test('assembledShare goes from 1 for the closed device to 0 at the default explosion and beyond', () => {
  assert.equal(assembledShare(0, 0.7), 1);
  assert.equal(assembledShare(0.7, 0.7), 0);
  assert.equal(assembledShare(1, 0.7), 0);
  const half = assembledShare(0.35, 0.7);
  assert.ok(half > 0 && half < 1);
  assert.equal(assembledShare(0, 0), 0);
});
