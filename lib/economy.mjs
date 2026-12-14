export const drinks=[{name:"水",cost:0,boost:1},{name:"咖啡",cost:25,boost:1.25},{name:"可樂",cost:45,boost:1.5},{name:"珍珠奶茶",cost:70,boost:1.8}];
export const attributes={capacity:"膀胱容量",density:"液滴密度",efficiency:"能量效率",control:"神經控制",perception:"宇宙感知"};
export const statLevel=(s,k)=>s.stats?.[k]||0;
export function buyStat(s,k){if(!Object.hasOwn(attributes,k))return s;const l=statLevel(s,k),cost=upgradeCost(l);return s.coins<cost?s:{...s,coins:s.coins-cost,stats:{...s.stats,[k]:l+1}}}
export function effectiveCharge(s,p){return p>=90-statLevel(s,"control")*.5&&p<=96+statLevel(s,"control")*.2?93:p}
export const initial=()=>({coins:0,level:0,runs:0});
export const upgradeCost=l=>100+75*l;
export function buyUpgrade(s){const cost=upgradeCost(s.level);return s.coins<cost?s:{...s,coins:s.coins-cost,level:s.level+1}}
export function launch(s,i){const d=drinks[i];if(!d||s.coins<d.cost)return null;return {profile:{...s,coins:s.coins-d.cost},energy:100*(equipment[s.equipped]?.boost||1)*d.boost*(1+s.level*.12)*(1+statLevel(s,"capacity")*.08)*(1+statLevel(s,"density")*.06)*(1+statLevel(s,"efficiency")*.05)}}
export function reward(depth,p,s={}){return Math.floor((20+Math.floor(depth*12)+(p>=90&&p<=96?50:0))*(1+statLevel(s,"perception")*.03))}
export function settle(s,depth,p){return {...s,coins:s.coins+reward(depth,p,s),runs:s.runs+1}}

export const equipment=[{name:"基礎護具",cost:0,boost:1},{name:"增壓護具",cost:250,boost:1.2},{name:"聚能核心",cost:600,boost:1.5}];
export function equip(s,i){const item=equipment[i];if(!item)return s;const owned=s.owned||[0];if(owned.includes(i))return {...s,equipped:i};if(s.coins<item.cost)return s;return {...s,coins:s.coins-item.cost,owned:[...owned,i],equipped:i}}
export const skills={boost:{name:"加速",cost:20,energy:45},split:{name:"分裂",cost:30,energy:65},drill:{name:"鑽頭",cost:25,energy:55}};
export function useSkill(sp,k){const s=skills[k];return s&&sp>=s.cost?{sp:sp-s.cost,energy:s.energy}:null}
