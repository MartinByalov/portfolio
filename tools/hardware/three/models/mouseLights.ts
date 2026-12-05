// The RGB lighting of the mouse: a rainbow which flows from the nose to the tail and turns on the wheel.
// A press of the DPI button shows the colour of the new stage for a moment.

import * as THREE from 'three';

const SHADES = 360;
/** How much of the rainbow passes in one second */
const FLOW = 0.14;
/** How long the colour of a stage is seen, and how long it then takes to fade away */
const FLASH = 1.4;
const FADE = 0.4;

export function createMouseLights(meshes: THREE.Mesh[]) {
  const rainbow = Array.from({ length: SHADES }, (_, i) => new THREE.Color().setHSL(i / SHADES, 1, 0.55, THREE.SRGBColorSpace));
  const lamps = meshes.map(mesh => {
    const position = mesh.geometry.getAttribute('position');
    const colors = new THREE.Float32BufferAttribute(new Float32Array(position.count * 3), 3);
    mesh.geometry.setAttribute('color', colors);
    // A light shows its own colours, which the lamps of the scene do not change
    for (const material of [mesh.material].flat()) material.dispose();
    mesh.material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    mesh.userData.baseOpacity = 1;
    mesh.userData.baseTransparent = false;
    // The place of every point in the rainbow: around a ring, or along the mouse and a little across it
    const places = Float32Array.from({ length: position.count }, (_, i) => (mesh.userData.ring
      ? Math.atan2(position.getY(i), position.getX(i)) / (Math.PI * 2)
      : (position.getZ(i) + mesh.position.z) / 3.6 + (position.getX(i) + mesh.position.x) * 0.15));
    return { colors, places };
  });

  let time = 0;
  let flashLeft = 0;
  const stage = new THREE.Color();
  const color = new THREE.Color();

  function paint() {
    const share = THREE.MathUtils.clamp(flashLeft / FADE, 0, 1);
    for (const { colors, places } of lamps) {
      places.forEach((place, i) => {
        const at = THREE.MathUtils.euclideanModulo(place - time * FLOW, 1);
        color.copy(rainbow[Math.floor(at * SHADES)] ?? stage);
        if (share > 0) color.lerp(stage, share);
        colors.setXYZ(i, color.r, color.g, color.b);
      });
      colors.needsUpdate = true;
    }
  }

  paint();

  return {
    flash(hex: number) {
      stage.set(hex);
      flashLeft = FLASH;
      paint();
    },
    /** The rainbow moves on */
    flow(dt: number) {
      time += dt;
      paint();
    },
    /** Lets the colour of a stage fade away. Returns true while it is still seen. */
    step(dt: number) {
      if (flashLeft <= 0) return false;
      flashLeft = Math.max(0, flashLeft - dt);
      paint();
      return true;
    },
  };
}
