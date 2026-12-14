export const clampAim=n=>Math.max(-1,Math.min(1,Number.isFinite(n)?n:0));
export function steer(position,target,dt){const t=Math.min(.05,Math.max(0,dt));return position+(clampAim(target)-position)*Math.min(1,t*5)}
export function steeringCost(from,to){return Math.abs(to-from)*4}
