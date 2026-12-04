// WebGL helpers shared by the main stage and the close-up view

import * as THREE from 'three';

// A software renderer draws without antialiasing, shadows and animations
export function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createRenderer(softwareGl: boolean, exposure: number): THREE.WebGLRenderer | null {
  try {
    const renderer = new THREE.WebGLRenderer({ antialias: !softwareGl, alpha: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = exposure;
    renderer.setPixelRatio(softwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !softwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.className = 'hw-canvas';
    return renderer;
  } catch {
    return null;
  }
}

// Calls back once the GPU has finished the frame, so a slow renderer does not queue frames
export function afterDraw(renderer: THREE.WebGLRenderer, isDisposed: () => boolean, done: () => void): void {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  if (!sync) {
    window.setTimeout(done, 70);
    return;
  }
  gl.flush();
  const poll = () => {
    if (!isDisposed() && gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.UNSIGNALED) {
      window.setTimeout(poll, 6);
      return;
    }
    gl.deleteSync(sync);
    window.setTimeout(done, 60);
  };
  window.setTimeout(poll, 6);
}
