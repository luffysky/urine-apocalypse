export function generateRoute(random=Math.random){
 const lane=()=>Math.min(2,Math.floor(random()*3))-1;
 const obstacles=Array.from({length:4},(_,i)=>({id:"rock-"+i,depth:3+i*4,x:lane()*.65,r:.3,cost:18+i*10,reward:20+i*20}));
 const pickups=Array.from({length:18},(_,i)=>{const depth=1.2+i;const blocked=obstacles.find(o=>Math.abs(o.depth-depth)<.5);let x=lane()*.65;if(blocked&&x===blocked.x)x=x===.65?0:.65;return {depth,x,kind:i%3===0?1:0}});
 const bonusLane=lane()*.65;for(let i=4;i<=6;i++){const p=pickups[i];const blocked=obstacles.find(o=>Math.abs(o.depth-p.depth)<.5);p.x=blocked?.x===bonusLane?(bonusLane===.65?0:.65):bonusLane;p.bonus=true;}return {obstacles,pickups};
}

export function collectCombo(streak,hit,kind){if(!hit)return {streak:0,coins:0,energy:0};const next=streak+1;return {streak:next,coins:(kind?0:10)+ (next%3===0?15:0),energy:kind?25:0};}
export function obstacleWarning(route,depth,broken=[]){return route.find(o=>!broken.includes(o.id)&&o.depth>depth&&o.depth-depth<=2)||null;}
