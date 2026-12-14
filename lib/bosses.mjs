export const bosses=[{id:"toilet",name:"變異馬桶",depth:0,hp:35,armor:1,reward:150},{id:"earth",name:"地球意志",depth:12,hp:180,armor:5,reward:1000},{id:"mothership",name:"外星文明母艦",depth:20,hp:300,armor:8,reward:2000}];
export function strike(boss,hp,energy,skill=""){const factor=skill==="weakpoint"?2.5:skill==="drill"?1.5:skill==="split"?1.2:1;const rate=factor/(1+boss.armor*.1);const cost=Math.min(Math.max(0,energy),hp/rate);const damage=Math.min(hp,cost*rate);return {hp:Math.max(0,hp-damage),energy:Math.max(0,energy-cost),damage}}
export function bossRewards(profile,ids){const old=profile.bossWins||[];const fresh=bosses.filter(b=>ids.includes(b.id)&&!old.includes(b.id));return {bossWins:[...new Set([...old,...fresh.map(b=>b.id)])],bonus:fresh.reduce((s,b)=>s+b.reward,0)}}

export const attacks={toilet:{name:"陶瓷碎片",damage:3,counter:"boost"},earth:{name:"高溫能量波",damage:12,counter:"drill"},mothership:{name:"母艦雷射",damage:20,counter:"split"}};
export function counterDamage(id,skill){const a=attacks[id];return a?a.damage*(a.counter===skill?.25:1):0}
export function teamStrike(boss,hp,energy,branches,dt,skill=""){const budget=Math.max(0,Math.min(.05,dt))*180;const main=strike(boss,hp,Math.min(energy,budget),skill);let left=main.hp;const next=branches.map(b=>{const amount=Math.min(b.energy,budget*.35);const hit=strike(boss,left,amount,"split");left=hit.hp;return {...b,energy:b.energy-amount+hit.energy}});return {hp:left,energy:energy-Math.min(energy,budget)+main.energy,branches:next}}

export function attackLane(x){return Math.max(-1,Math.min(1,Math.round(x/.65)))*.65;}
export function dodgeDamage(id,skill,x,target){return Math.abs(x-target)>.32?0:counterDamage(id,skill);}

export function weakpointLane(target){return target===0?.65:0}
export function precisionStrike(x,target,windowOpen,skill){return !!skill&&windowOpen&&Math.abs(x-weakpointLane(target))<=.24}
