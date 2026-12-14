export const resistance=[12,35,65,90,125,180,250,350,500,750];
export function multiplier(p){return p<30?.5:p<60?1:p<90?1.5:p<=96?2.5:.8}
export function depthForEnergy(e){let d=0;for(const r of resistance){const x=Math.min(2,Math.max(0,e)/r);d+=x;e-=x*r;if(x<2)break}return d}
export function remainingEnergy(e,d){return Math.max(0,e-resistance.reduce((sum,r,i)=>sum+r*Math.min(2,Math.max(0,d-i*2)),0))}
export function advanceDepth(d,e,dt){return Math.min(depthForEnergy(e),d+Math.max(.4,Math.sqrt(remainingEnergy(e,d))*.45)*Math.max(0,Math.min(dt,.05)))}

export function materialCost(from,to){return resistance.reduce((sum,r,i)=>sum+r*Math.max(0,Math.min(to,(i+1)*2)-Math.max(from,i*2)),0)}
export function stepPenetration(depth,energy,dt,factor=1,speed=1,gate=resistance.length*2){const target=Math.min(Math.max(depth,gate),resistance.length*2,depth+Math.max(.4,Math.sqrt(Math.max(0,energy))*.45)*Math.min(.05,Math.max(0,dt))*speed);let end=target;if(materialCost(depth,end)*factor>energy){let lo=depth,hi=end;for(let i=0;i<40;i++){const mid=(lo+hi)/2;if(materialCost(depth,mid)*factor<=energy)lo=mid;else hi=mid}end=lo}return {depth:end,energy:Math.max(0,energy-materialCost(depth,end)*factor)}}
