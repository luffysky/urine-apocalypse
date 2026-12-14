import * as THREE from "three";
export function createBossScenes(scene){
const models={};const mat=(color,emissive=0)=>new THREE.MeshStandardMaterial({color,emissive,metalness:.45,roughness:.35});
function group(id){const g=new THREE.Group();scene.add(g);g.visible=false;models[id]=g;return g}
function mesh(g,geo,m,x=0,y=0,z=0){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
const toilet=group("toilet"),white=mat(0xe5e4dc),red=mat(0xff2525,0xaa0000);
mesh(toilet,new THREE.LatheGeometry([[0,0],[.32,0],[.38,.2],[.58,.5],[.55,.65],[.43,.65],[.32,.35],[0,.3]].map(p=>new THREE.Vector2(...p)),32),white);
mesh(toilet,new THREE.BoxGeometry(.9,.65,.35),white,0,.7,-.45);for(const x of [-.24,.24])mesh(toilet,new THREE.SphereGeometry(.085,12,8),red,x,.75,.05);
const earth=group("earth");mesh(earth,new THREE.IcosahedronGeometry(.8,2),mat(0x9b361c,0x661400));const halo=mesh(earth,new THREE.TorusGeometry(1,.045,8,48),mat(0xff8c30,0xff4400));halo.rotation.x=1.1;
const ship=group("mothership"),metal=mat(0x64748b),glow=mat(0x80eeff,0x227799);mesh(ship,new THREE.SphereGeometry(1,32,16),metal).scale.set(1.5,.28,1);mesh(ship,new THREE.SphereGeometry(.48,24,16),glow,0,.22,0);for(let i=0;i<12;i++){const a=i*Math.PI/6;mesh(ship,new THREE.SphereGeometry(.075,12,8),glow,1.2*Math.cos(a),0,.8*Math.sin(a))}
const portal=mesh(ship,new THREE.TorusGeometry(1.6,.06,12,64),glow);portal.rotation.x=Math.PI/2;
return {update(id,depth,t,age){for(const [key,g] of Object.entries(models)){g.visible=key===id;if(g.visible){g.position.set(0,-depth+.25,-1.15);g.scale.setScalar(Math.min(1,.2+age*2));g.rotation.y=t*.0006;}}portal.scale.setScalar(1+.12*Math.sin(t*.006));halo.rotation.z=t*.001;}};
}
