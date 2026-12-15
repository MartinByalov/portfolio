import * as THREE from '../three/three.module.js';

// Authoring rigs from the standalone presets/dioramas previews. Apply per material
// rather than adding global lights: one zone must not light every other zone.
export const DIORAMA_LIGHT_RIGS={
  'TZ-002':{sky:0xcdeaff,ground:0x1b2730,hemi:1.55,ambient:0x4b6472,ambientIntensity:.38,sun:0xfff0d9,sunIntensity:3.2,sunPosition:[-155,240,130],fill:0x7acfff,fillIntensity:1,fillPosition:[120,60,-160]},
  'TZ-003':{sky:0xe9f7ff,ground:0x283640,hemi:1.7,ambient:0x607884,ambientIntensity:.34,sun:0xfff2d8,sunIntensity:3,sunPosition:[-180,220,120],fill:0x86ceef,fillIntensity:1,fillPosition:[120,70,-160]},
  'TZ-004':{sky:0xe9f8ff,ground:0x26333d,hemi:1.65,ambient:0x536c79,ambientIntensity:.28,sun:0xfff0d5,sunIntensity:3.1,sunPosition:[-190,240,130],fill:0x81c9eb,fillIntensity:.9,fillPosition:[130,80,-170]},
  'TZ-005':{sky:0xcbe9ff,ground:0x14212a,hemi:1.65,ambient:0x000000,ambientIntensity:0,sun:0xfff1d2,sunIntensity:2.25,sunPosition:[180,300,130],fill:0x8fdcff,fillIntensity:1.1,fillPosition:[-250,80,-180],globalDirections:true}
};

export function installDioramaLighting(root,zoneId,project,sourceRoot=root,frameProject=project,compiled=null){
  const rig=DIORAMA_LIGHT_RIGS[zoneId];
  if(!rig)return{materials:0,pointLights:0};
  root.updateMatrixWorld(true);sourceRoot.updateMatrixWorld(true);
  const origin=frameProject(0,0,0);
  const basis=new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeBasis(
    frameProject(1,0,0).sub(origin).normalize(),
    frameProject(0,1,0).sub(origin).normalize(),
    frameProject(0,0,1).sub(origin).normalize()
  ));
  const direction=p=>rig.globalDirections?new THREE.Vector3(...p).normalize():new THREE.Vector3(...p).applyMatrix3(basis).normalize();
  const color=(hex,intensity)=>new THREE.Color(hex).multiplyScalar(intensity);
  const points=[];
  sourceRoot.traverse(o=>{
    if(!o.isPointLight||!o.visible)return;
    const p=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
    const world=project(p.x,p.y,p.z);
    // Inverse-square lights need intensity scaled by squared distance units.
    const scale=sourceRoot===root
      ?frameProject(0,1,0).distanceTo(origin)
      :project(p.x,p.y+1,p.z).distanceTo(world);
    points.push({position:world,color:o.color.clone().multiplyScalar(o.intensity*Math.pow(scale,o.decay)),distance:o.distance*scale,decay:o.decay});
    if(sourceRoot===root)o.visible=false; // Scoped shader light replaces global spill.
  });
  if(compiled){
    points.length=0;
    for(let i=0;compiled[`terraZonePointPosition${i}`];i++)points.push({position:new THREE.Vector3().fromArray(compiled[`terraZonePointPosition${i}`]),color:new THREE.Color().fromArray(compiled[`terraZonePointColor${i}`]),distance:compiled[`terraZonePointDistance${i}`],decay:compiled[`terraZonePointDecay${i}`]});
  }
  const uniforms={
    terraZoneUp:{value:direction([0,1,0])},
    terraZoneSky:{value:color(rig.sky,rig.hemi)},terraZoneGround:{value:color(rig.ground,rig.hemi)},
    terraZoneAmbient:{value:color(rig.ambient,rig.ambientIntensity)},
    terraZoneSunDirection:{value:direction(rig.sunPosition)},terraZoneSunColor:{value:color(rig.sun,rig.sunIntensity)},
    terraZoneFillDirection:{value:direction(rig.fillPosition)},terraZoneFillColor:{value:color(rig.fill,rig.fillIntensity)}
  };
  if(compiled)for(const [key,u] of Object.entries(uniforms))u.value=typeof compiled[key]==='number'?compiled[key]:u.value.fromArray(compiled[key]);
  let declarations=`
uniform vec3 terraZoneUp, terraZoneSky, terraZoneGround, terraZoneAmbient;
uniform vec3 terraZoneSunDirection, terraZoneSunColor, terraZoneFillDirection, terraZoneFillColor;
`;
  let pointCode='';
  points.forEach((point,i)=>{
    uniforms[`terraZonePointPosition${i}`]={value:point.position};
    uniforms[`terraZonePointColor${i}`]={value:point.color};
    uniforms[`terraZonePointDistance${i}`]={value:point.distance};
    uniforms[`terraZonePointDecay${i}`]={value:point.decay};
    declarations+=`uniform vec3 terraZonePointPosition${i}, terraZonePointColor${i};\nuniform float terraZonePointDistance${i}, terraZonePointDecay${i};\n`;
    pointCode+=`{
      vec3 delta=(viewMatrix*vec4(terraZonePointPosition${i},1.0)).xyz-geometryPosition;
      float distanceToLight=length(delta);
      zoneLight.direction=normalize(delta);
      zoneLight.color=terraZonePointColor${i}*getDistanceAttenuation(distanceToLight,terraZonePointDistance${i},terraZonePointDecay${i});
      RE_Direct(zoneLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
    }\n`;
  });
  const lighting=`
#include <lights_fragment_begin>
// Replace preview-global light contributions with this zone's authored rig.
#if defined(RE_Direct)
  reflectedLight.directDiffuse=vec3(0.0);
  reflectedLight.directSpecular=vec3(0.0);
  IncidentLight zoneLight;
  zoneLight.visible=true;
  zoneLight.direction=normalize(mat3(viewMatrix)*terraZoneSunDirection);
  zoneLight.color=terraZoneSunColor;
  RE_Direct(zoneLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  zoneLight.direction=normalize(mat3(viewMatrix)*terraZoneFillDirection);
  zoneLight.color=terraZoneFillColor;
  RE_Direct(zoneLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  ${pointCode}
#endif
#if defined(RE_IndirectDiffuse)
  float skyWeight=0.5*dot(geometryNormal,normalize(mat3(viewMatrix)*terraZoneUp))+0.5;
  irradiance=terraZoneAmbient+mix(terraZoneGround,terraZoneSky,skyWeight);
#endif
`;
  const materials=new Map();
  function install(material){
    if(!material||!(material.isMeshStandardMaterial||material.isMeshPhysicalMaterial||material.isMeshPhongMaterial))return material;
    if(materials.has(material))return materials.get(material);
    const clone=material.clone(),previous=material.onBeforeCompile,previousKey=material.customProgramCacheKey?.();
    if(typeof clone.onBuild!=='function')clone.onBuild=()=>{};
    clone.onBeforeCompile=function(shader,renderer){
      previous?.call(this,shader,renderer);
      Object.assign(shader.uniforms,uniforms);
      shader.fragmentShader=declarations+shader.fragmentShader.replace('#include <lights_fragment_begin>',lighting);
    };
    clone.customProgramCacheKey=()=>`${previousKey}|terraZoneLighting:v1:${zoneId}:${points.length}`;
    clone.needsUpdate=true;materials.set(material,clone);return clone;
  }
  root.traverse(o=>{if(o.material)o.material=Array.isArray(o.material)?o.material.map(install):install(o.material);});
  const diagnostics={materials:materials.size,pointLights:points.length,rig:zoneId};
  // Serializable compile-time light parameters; shader hooks themselves are not JSON.
  diagnostics.uniforms=Object.fromEntries(Object.entries(uniforms).map(([key,u])=>[key,
    typeof u.value==='number'?u.value:u.value.toArray()]));
  root.userData.authoredLighting=diagnostics;
  return diagnostics;
}