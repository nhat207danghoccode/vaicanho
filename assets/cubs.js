(() => { // hai gấu con ngồi chơi đồ chơi (nhân bản từ gấu lớn)
const AT={x:-1,z:3.65};
let cubs,ball,block;
function build(api){
 const big=Object.values(api.bears),scene=big[0].rig.root.parent;
 const kit={};scene.traverse(o=>{if(o.isMesh){const g=o.geometry.type;if(!kit[g])kit[g]=o.geometry.constructor;if(!kit.mat&&o.material.isMeshStandardMaterial)kit.mat=o.material.constructor;if(!kit.mesh)kit.mesh=o.constructor;}});
 const add=(type,args,color,x,y,z)=>{const m=new kit.mesh(new kit[type](...args),new kit.mat({color,roughness:.8}));m.position.set(AT.x+x,y,AT.z+z);scene.add(m);return m;};
 add('CylinderGeometry',[1.35,1.35,.03,32],0xf7a8c4,0,.07,0); // thảm
 add('BoxGeometry',[.22,.22,.22],0xff7a59,-.12,.14,.32);
 add('BoxGeometry',[.22,.22,.22],0x4d9de0,.13,.14,.34);
 block=add('BoxGeometry',[.2,.2,.2],0xffd23f,0,.36,.33);
 ball=add('SphereGeometry',[.16,20,16],0x7054c5,0,.2,-.05);
 cubs=[['seo',-.75],['content',.75]].map(([id,x],i)=>{
  const src=api.bears[id]||big[i],root=src.rig.root.clone(true);
  const from=[],to=[];src.rig.root.traverse(o=>from.push(o));root.traverse(o=>{to.push(o);o.userData={};});
  const part={};Object.keys(src.rig).forEach(k=>{const n=from.indexOf(src.rig[k]);if(n>=0)part[k]=to[n];});
  if(part.ring)part.ring.visible=false;if(part.heldCup)part.heldCup.visible=false;
  root.position.set(AT.x+x,0,AT.z);root.rotation.set(0,-x*.9,0);root.scale.multiplyScalar(.6);
  part.headGroup.scale.multiplyScalar(1.18);scene.add(root);return part;
 });
}
window.boCubs=(dt,t)=>{
 if(!cubs)build(window.boApi);
 cubs.forEach((r,i)=>{
  const s=Math.sin(t*2.4+i*2.2);
  r.bodyGroup.position.set(0,-.24,0);r.bodyGroup.rotation.set(.08,0,s*.05);
  r.headGroup.rotation.set(.12+s*.06,0,Math.sin(t*1.3+i)*.14);
  r.leftLeg.rotation.set(-1.45,0,-.25);r.rightLeg.rotation.set(-1.45,0,.25);
  r.leftArm.rotation.set(-.8-Math.max(0,s)*.7,0,-.15);r.rightArm.rotation.set(-.8-Math.max(0,-s)*.7,0,.15);
 });
 ball.position.x=AT.x+Math.sin(t*1.2)*.33;ball.rotation.z=-ball.position.x*6;
 block.position.y=.36+Math.max(0,Math.sin(t*2.4))*.22;block.rotation.y=t*.8;
};
})();
