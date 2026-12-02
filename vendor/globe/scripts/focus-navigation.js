import * as THREE from '../three/three.module.js';

export function installFocusNavigation(camera,controls,canvas,getObjects){
  const raycaster=new THREE.Raycaster();
  let gesture=null;
  controls.mouseButtons.LEFT=THREE.MOUSE.ROTATE;
  controls.mouseButtons.MIDDLE=null;
  controls.mouseButtons.RIGHT=null;
  function focusCenter(){
    camera.updateMatrixWorld();
    raycaster.setFromCamera(new THREE.Vector2(0,0),camera);
    const objects=getObjects();
    objects.forEach(object=>object.updateMatrixWorld(true));
    const hits=raycaster.intersectObjects(objects,true);
    const hit=hits.find(hit=>{
      if(!hit.object.isMesh)return false;
      for(let o=hit.object;o;o=o.parent)if(!o.visible)return false;
      return true;
    });
    if(hit){controls.minDistance=.5;controls.target.copy(hit.point);controls.update();}
    return hit?.point||controls.target;
  }
  function down(event){
    if(event.button===0){
      event.preventDefault();event.stopImmediatePropagation();
      gesture={id:event.pointerId,button:0,x:event.clientX,y:event.clientY};
      controls.enabled=false;canvas.setPointerCapture(event.pointerId);
      return;
    }
    if(event.button!==1&&event.button!==2)return;
    event.preventDefault();event.stopImmediatePropagation();
    focusCenter();
    gesture={id:event.pointerId,button:event.button,x:event.clientX,y:event.clientY};
    controls.enabled=false;
    canvas.setPointerCapture(event.pointerId);
  }
  function move(event){
    if(!gesture||event.pointerId!==gesture.id)return;
    event.preventDefault();event.stopImmediatePropagation();
    const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
    gesture.x=event.clientX;gesture.y=event.clientY;
    if(gesture.button===0){
      // Rotate the current camera frame around the globe origin, not around a
      // previously selected building. Rotate its focus too: no down-event reset.
      const scale=2*Math.PI/Math.max(canvas.clientHeight,1)*controls.rotateSpeed;
      const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);
      const upAxis=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion);
      const rotation=new THREE.Quaternion().setFromAxisAngle(upAxis,-dx*scale)
        .multiply(new THREE.Quaternion().setFromAxisAngle(right,-dy*scale));
      camera.position.applyQuaternion(rotation);controls.target.applyQuaternion(rotation);
      camera.up.applyQuaternion(rotation);camera.quaternion.premultiply(rotation);
      camera.updateMatrixWorld();return;
    }
    const offset=camera.position.clone().sub(controls.target);
    const align=new THREE.Quaternion().setFromUnitVectors(camera.up.clone().normalize(),new THREE.Vector3(0,1,0));
    offset.applyQuaternion(align);
    const spherical=new THREE.Spherical().setFromVector3(offset);
    const scale=2*Math.PI/Math.max(canvas.clientHeight,1)*controls.rotateSpeed;
    if(gesture.button===2)spherical.theta-=dx*scale;
    spherical.phi=THREE.MathUtils.clamp(spherical.phi-dy*scale,.02,Math.PI-.02);
    offset.setFromSpherical(spherical).applyQuaternion(align.invert());
    camera.position.copy(controls.target).add(offset);
    camera.lookAt(controls.target);
  }
  function up(event){
    if(!gesture||event.pointerId!==gesture.id)return;
    event.preventDefault();event.stopImmediatePropagation();
    if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);
    gesture=null;controls.enabled=true;controls.update();
  }
  canvas.addEventListener('pointerdown',down,true);
  canvas.addEventListener('pointermove',move,true);
  canvas.addEventListener('pointerup',up,true);
  canvas.addEventListener('pointercancel',up,true);
  canvas.addEventListener('contextmenu',event=>event.preventDefault());
  return{focusCenter,diagnostics:()=>({gesture:gesture?.button===0?'globe-rotate':gesture?.button===1?'tilt':gesture?'focus-orbit':null,target:controls.target.toArray()})};
}