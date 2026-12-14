export const drinks=[{name:"水",cost:0,boost:1},{name:"咖啡",cost:25,boost:1.25},{name:"可樂",cost:45,boost:1.5},{name:"珍珠奶茶",cost:70,boost:1.8}];
export const initial=()=>({coins:0,level:0,runs:0});
export const upgradeCost=l=>100+75*l;
export function buyUpgrade(s){const cost=upgradeCost(s.level);return s.coins<cost?s:{...s,coins:s.coins-cost,level:s.level+1}}
export function launch(s,i){const d=drinks[i];if(!d||s.coins<d.cost)return null;return {profile:{...s,coins:s.coins-d.cost},energy:100*d.boost*(1+s.level*.12)}}
export function reward(depth,p){return 20+Math.floor(depth*12)+(p>=90&&p<=96?50:0)}
export function settle(s,depth,p){return {...s,coins:s.coins+reward(depth,p),runs:s.runs+1}}
