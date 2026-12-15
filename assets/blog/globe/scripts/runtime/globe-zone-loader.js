import * as THREE from '../../three/three.module.js';
import { installDioramaLighting } from '../diorama-lighting.js';
import { interpolateParticles, particleStepLimit } from './particle-playback.js';

export async function loadCompiledGlobeZone(id, runtimeBase = ''){
  const base = runtimeBase
    ? new URL(`world-data/runtime/globe/${id.toLowerCase()}/`, runtimeBase)
    : new URL(`../../world-data/runtime/globe/${id.toLowerCase()}/`, import.meta.url);
  const get=async name=>{const r=await fetch(new URL(name,base));if(!r.ok)throw new Error(`${id}/${name}: ${r.status}`);return r;};
  const [manifest,json,buffer,animation,animationBuffer]=await Promise.all([
    get('manifest.json').then(r=>r.json()),get('runtime.json').then(r=>r.json()),get('runtime.bin').then(r=>r.arrayBuffer()),
    get('animation.json').then(r=>r.json()),get('animation.bin').then(r=>r.arrayBuffer())
  ]);
  if(manifest.threeVersion!==THREE.REVISION||manifest.mode!=='globe')throw new Error('Incompatible compiled globe zone '+id);
  function hydrate(value,binary){
    if(!value||typeof value!=='object')return;
    if(value.binary){const b=value.binary,C={Float32Array,Uint32Array,Uint16Array,Uint8Array,Int16Array,Int8Array,Float64Array,Uint8ClampedArray}[b.type];
      if(!C||b.offset+b.length*C.BYTES_PER_ELEMENT>binary.byteLength)throw new Error('Invalid binary range');
      value.array=new C(binary,b.offset,b.length);delete value.binary;}
    for(const child of Object.values(value))if(child&&typeof child==='object'&&!ArrayBuffer.isView(child))hydrate(child,binary);
  }
  hydrate(json,buffer);hydrate(animation,animationBuffer);
  const root=await new THREE.ObjectLoader().parseAsync(json),objects=new Map(),materials=new Map();
  root.traverse(o=>{
    objects.set(o.uuid,o);if(o.matrixAutoUpdate)o.updateMatrix();o.matrixAutoUpdate=false;
    if(o.geometry){o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere();}
    if(o.isInstancedMesh){o.computeBoundingBox();o.computeBoundingSphere();}
    for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)materials.set(m.uuid,m);
    // Authoring adapters sometimes project a sprite into a mesh but retain its
    // SpriteMaterial. The sprite shader still requires the object center uniform.
    if(o.material?.isSpriteMaterial&&!o.center)o.center=new THREE.Vector2(.5,.5);
  });
  const channels=animation.channels.map(c=>{
    const target=c.kind==='opacity'?materials.get(c.target):objects.get(c.target);
    if(!target)throw new Error(`${id}: lost animation target ${c.target}`);
    if(c.kind==='position')target.frustumCulled=false;
    return{...c,target,maxStep:c.kind==='position'?particleStepLimit(c.values.array,c.width,animation.frames):0};
  });
  if(manifest.lighting){
    // Capture animation-material references before wrapping lighting hooks.
    installDioramaLighting(root,id,(x,y,z)=>new THREE.Vector3(x,y,z),root,undefined,manifest.lighting.uniforms);
  }
  const times=[];root.traverse(o=>{for(const m of Array.isArray(o.material)?o.material:[o.material])if(m?.uniforms?.uTime)times.push(m.uniforms.uTime);});
  // Untextured point sprites otherwise render as square pixels. Keep the
  // authored color, size, blending and fog; only soften the particle silhouette.
  root.traverse(o=>{
    if(!o.isPoints||!o.material?.isPointsMaterial||o.material.map||o.material.alphaMap)return;
    const material=o.material,previous=material.onBeforeCompile;
    material.onBeforeCompile=function(shader,renderer){
      previous.call(this,shader,renderer);
      shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',`
        float particleRadius=length(gl_PointCoord-vec2(0.5));
        diffuseColor.a*=1.0-smoothstep(0.25,0.5,particleRadius);
        if(diffuseColor.a<0.01)discard;
        #include <alphatest_fragment>
      `);
    };
    material.customProgramCacheKey=()=> 'terraSoftParticle:v1';material.needsUpdate=true;
  });
  function updateNative(dt,t){
    const frame=((t%animation.duration)*animation.hz),a=Math.floor(frame)%animation.frames,b=(a+1)%animation.frames,f=frame-Math.floor(frame);
    for(const channel of channels){
      const values=channel.values.array,w=channel.width;
      if(channel.kind==='opacity'){channel.target.opacity=values[a*w]*(1-f)+values[b*w]*f;continue;}
      const destination=channel.kind==='matrix'?channel.target.matrix.elements:channel.target.geometry.attributes.position.array;
      if(channel.kind==='position')interpolateParticles(destination,values,w,a,b,f,channel.maxStep);
      else for(let i=0;i<w;i++)destination[i]=values[a*w+i]*(1-f)+values[b*w+i]*f;
      if(channel.kind==='matrix')channel.target.matrixWorldNeedsUpdate=true;
      else channel.target.geometry.attributes.position.needsUpdate=true;
    }
    for(const uniform of times)uniform.value=t;
  }
  root.updateMatrixWorld(true);
  return{root,manifest,bytes:buffer.byteLength+animationBuffer.byteLength,
    exact:{updateNative,roots:{nativeRoot:root}},
    performanceState:{bounds:new THREE.Sphere(new THREE.Vector3().fromArray(manifest.bounds.center),manifest.bounds.radius),...manifest.performance},
    batching:manifest.batching};
}