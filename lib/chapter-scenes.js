import * as THREE from "three";
export function createChapterScenes(scene){
const groups=Array.from({length:5},()=>{const g=new THREE.Group();g.visible=false;scene.add(g);return g});
function add(i,g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);groups[i].add(o);return o}
const steel=new THREE.MeshStandardMaterial({color:0x627581,metalness:.8,roughness:.35});
for(let i=0;i<5;i++){const pipe=add(1,new THREE.CylinderGeometry(.16,.16,4.6,16),steel,0,-2.4-i*.65,-.8);pipe.rotation.z=Math.PI/2;for(const x of [-1.5,1.5])add(1,new THREE.TorusGeometry(.18,.035,8,16),steel,x,-2.4-i*.65,-.8).rotation.y=Math.PI/2}
const crystal=new THREE.MeshStandardMaterial({color:0x66b6d5,emissive:0x164b68,metalness:.3,roughness:.25});
for(let i=0;i<36;i++){const x=(i%2?1:-1)*( .7+(i%5)*.23);const o=add(2,new THREE.ConeGeometry(.12+(i%3)*.06,.35+(i%4)*.16,5),crystal,x,-6-(i%12)*.45,-.65);o.rotation.z=(i%2?1:-1)*.6}
const lava=new THREE.MeshStandardMaterial({color:0xff6018,emissive:0xff3600,emissiveIntensity:1.6,roughness:.5});
const streams=[];for(let i=0;i<7;i++){const o=add(3,new THREE.TorusGeometry(.6+i*.19,.055,8,48),lava,0,-12.4-i*.9,-.8);o.rotation.x=Math.PI/2;streams.push(o)}
const core=add(3,new THREE.SphereGeometry(1.1,32,24),lava,0,-17,-1.4);
const heat=new THREE.PointLight(0xff4200,8,8);heat.position.set(0,-15,0);groups[3].add(heat);
const earth=add(4,new THREE.SphereGeometry(1.3,40,32),new THREE.MeshStandardMaterial({color:0x2675ac,roughness:.7}),0,-20,-1.8);
const land=new THREE.MeshStandardMaterial({color:0x5a9952});for(let i=0;i<12;i++){const a=i*2.4,b=Math.acos(1-2*(i+.5)/12);const o=new THREE.Mesh(new THREE.IcosahedronGeometry(.32+(i%3)*.08,1),land);o.position.set(1.15*Math.sin(b)*Math.cos(a),1.15*Math.cos(b),1.15*Math.sin(b)*Math.sin(a));earth.add(o)}
return {update(chapter,t){groups.forEach((g,i)=>g.visible=i===chapter);if(chapter===3){lava.emissiveIntensity=1.4+.5*Math.sin(t*.004);streams.forEach((o,i)=>{o.scale.setScalar(1+.08*Math.sin(t*.003+i));o.rotation.z=t*.0005+i});core.rotation.y=t*.0004;heat.intensity=7+2*Math.sin(t*.005)}if(chapter===4)earth.rotation.y=t*.0003}};
}
