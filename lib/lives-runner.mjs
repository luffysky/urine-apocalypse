export function runnerStep(depth,dt,boost=false){return depth+Math.max(0,Math.min(.05,dt))*(boost?2:1)*(.8+Math.min(1.6,Math.max(0,depth)*.012))}
export function runnerCollision(from,to,x,route,passed,lives,immune=false){if(immune||lives<=0)return {hits:[],lives,depth:to};const hits=route.filter(o=>!passed.includes(o.id)&&o.depth>from&&o.depth<=to&&Math.abs(x-o.x)<=o.r).slice(0,lives);return {hits:hits.map(o=>o.id),lives:Math.max(0,lives-hits.length),depth:hits.length>=lives?hits[hits.length-1].depth:to}}

export function arcadeRoute(route,index=0){const kinds=["rock","pipe","crystal","barrier"];return {...route,obstacles:route.obstacles.map((o,i)=>{const kind=kinds[(i+index)%4];return {...o,kind,r:kind==="barrier"?.42:kind==="pipe"?.34:.3}})}}

export function arcadeSupplies(route,index=0,random=Math.random){return {...route,pickups:route.pickups.map((p,i)=>({...p,kind:index>0&&i===8&&random()<.5?2:index>0&&i===14&&random()<.5?3:p.kind}))}}
export function applySupply(kind,lives,shield){return {lives:kind===2?Math.min(3,lives+1):lives,shield:kind===3?true:shield}}
