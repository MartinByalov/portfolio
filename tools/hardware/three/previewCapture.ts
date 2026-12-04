import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { computePreviewCameraPlacement } from '../logic/hardware.js';
import { createCanvas } from './canvas.js';
import type { BuiltComponentPart } from './modelTypes.js';

const PREVIEW_WIDTH = 560;
const PREVIEW_HEIGHT = 315;
const PREVIEW_FOV = 34;

interface SavedMaterialState {
  mat: THREE.Material;
  emissiveHex: number | null;
  emissiveIntensity: number | null;
  transparent: boolean;
  opacity: number;
  depthWrite: boolean;
}

function makePreviewShadowTexture(): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(192, 192);
  const grad = ctx.createRadialGradient(96, 96, 10, 96, 96, 92);
  grad.addColorStop(0, 'rgba(24, 30, 26, 0.24)');
  grad.addColorStop(0.55, 'rgba(24, 30, 26, 0.09)');
  grad.addColorStop(1, 'rgba(24, 30, 26, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 192, 192);
  return new THREE.CanvasTexture(c);
}

interface PreviewStage {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  environment: THREE.WebGLRenderTarget;
  shadow: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
}

/**
 * Isolated offscreen WebGL studio capturer that produces crisp, centered 3D snapshots
 * of individual hardware components on demand without mutating the main viewport state.
 */
export class ComponentPreviewCapturer {
  private stage: PreviewStage | null = null;
  private failed = false;
  private readonly isSoftwareGl: boolean;

  constructor(isSoftwareGl: boolean) {
    this.isSoftwareGl = isSoftwareGl;
  }

  private ensureStage(): PreviewStage | null {
    if (this.failed || this.stage) return this.stage;

    try {
      const renderer = new THREE.WebGLRenderer({
        antialias: !this.isSoftwareGl,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.setPixelRatio(1);
      renderer.setSize(PREVIEW_WIDTH, PREVIEW_HEIGHT, false);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;
      pmrem.dispose();

      const hemi = new THREE.HemisphereLight(0xf4f8ff, 0xc4c9c5, 1.08);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.65);
      keyLight.position.set(5.5, 8.0, 6.5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xdcebff, 0.78);
      rimLight.position.set(-6.5, 4.0, -5.5);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xf6f8f5, 0.55);
      fillLight.position.set(-4.5, -2.5, 5.5);
      scene.add(fillLight);

      const shadowGeo = new THREE.PlaneGeometry(1, 1);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: makePreviewShadowTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.78,
      });
      const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.renderOrder = -1;
      scene.add(shadowPlane);

      const camera = new THREE.PerspectiveCamera(
        PREVIEW_FOV,
        PREVIEW_WIDTH / PREVIEW_HEIGHT,
        0.01,
        120,
      );

      this.stage = { renderer, scene, camera, environment: envRT, shadow: shadowPlane };
    } catch {
      this.failed = true;
    }
    return this.stage;
  }

  capturePart(part: BuiltComponentPart): string | null {
    const stage = this.ensureStage();
    if (!stage) return null;
    const { renderer, scene, camera, shadow: shadowPlane } = stage;

    const origParent = part.group.parent;
    const origPosition = part.group.position.clone();
    const savedMaterials: SavedMaterialState[] = [];

    try {
      // Save current highlight/x-ray overrides and restore authentic base materials for portrait render
      for (const mesh of part.meshes) {
        if (mesh instanceof THREE.InstancedMesh && !mesh.boundingBox) {
          mesh.computeBoundingBox();
        }
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const baseEmissive: number = mesh.userData.baseEmissive ?? 0x000000;
        const baseEmissiveIntensity: number = mesh.userData.baseEmissiveIntensity ?? 0;
        const baseOpacity: number = mesh.userData.baseOpacity ?? 1;
        const baseTransparent: boolean = mesh.userData.baseTransparent ?? false;

        for (const mat of mats) {
          savedMaterials.push({
            mat,
            emissiveHex:
              'emissive' in mat && mat.emissive instanceof THREE.Color
                ? mat.emissive.getHex()
                : null,
            emissiveIntensity:
              'emissiveIntensity' in mat && typeof mat.emissiveIntensity === 'number'
                ? mat.emissiveIntensity
                : null,
            transparent: mat.transparent,
            opacity: mat.opacity,
            depthWrite: mat.depthWrite,
          });

          if ('emissive' in mat && mat.emissive instanceof THREE.Color) {
            mat.emissive.setHex(baseEmissive);
            (mat as THREE.MeshStandardMaterial).emissiveIntensity = baseEmissiveIntensity;
          }
          mat.transparent = baseTransparent;
          mat.opacity = baseOpacity;
          mat.depthWrite = !baseTransparent;
        }
      }

      // Move isolated part into preview stage and center its bounding box at origin
      part.group.position.set(0, 0, 0);
      scene.add(part.group);
      part.group.updateMatrixWorld(true);

      const box = new THREE.Box3().setFromObject(part.group);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      part.group.position.set(-center.x, -center.y, -center.z);
      part.group.updateMatrixWorld(true);

      const placement = computePreviewCameraPlacement(
        { x: 0, y: 0, z: 0 },
        { x: size.x, y: size.y, z: size.z },
        PREVIEW_WIDTH / PREVIEW_HEIGHT,
        PREVIEW_FOV,
        part.meta.previewAngle,
      );

      camera.position.set(placement.position.x, placement.position.y, placement.position.z);
      camera.lookAt(placement.target.x, placement.target.y, placement.target.z);
      camera.near = Math.max(0.01, camera.position.length() * 0.04);
      camera.far = Math.max(80, camera.position.length() * 8);
      camera.updateProjectionMatrix();

      shadowPlane.scale.set(placement.shadowScale, placement.shadowScale, 1);
      shadowPlane.position.set(0, -size.y * 0.5 - Math.max(0.02, size.y * 0.06), 0);

      renderer.render(scene, camera);
      return renderer.domElement.toDataURL('image/png');
    } catch {
      return null;
    } finally {
      scene.remove(part.group);
      part.group.position.copy(origPosition);
      if (origParent) {
        origParent.add(part.group);
      }
      part.group.updateMatrixWorld(true);

      for (const saved of savedMaterials) {
        if (saved.emissiveHex !== null && 'emissive' in saved.mat && saved.mat.emissive instanceof THREE.Color) {
          saved.mat.emissive.setHex(saved.emissiveHex);
        }
        if (saved.emissiveIntensity !== null && 'emissiveIntensity' in saved.mat) {
          (saved.mat as THREE.MeshStandardMaterial).emissiveIntensity = saved.emissiveIntensity;
        }
        saved.mat.transparent = saved.transparent;
        saved.mat.opacity = saved.opacity;
        saved.mat.depthWrite = saved.depthWrite;
      }
    }
  }

  dispose(): void {
    if (!this.stage) return;
    const { renderer, environment, shadow } = this.stage;
    shadow.geometry.dispose();
    shadow.material.map?.dispose();
    shadow.material.dispose();
    environment.dispose();
    renderer.dispose();
    this.stage = null;
  }
}
