// Types shared by the whole site. A declaration file: nothing is compiled from it.

// The copies of Three.js in scripts/three/ come without type declarations.
declare module '*/three.module.js';
declare module '*/GLTFLoader.js';
declare module '*/OrbitControls.js';

// One component of a lesson, as it is written in the JSON file. Each component reads its own further fields.
interface ComponentData {
  id: string;
  type?: string;
  title?: string;
  [field: string]: any;
}
