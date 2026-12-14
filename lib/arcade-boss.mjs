export function arcadeAttack(depth,x,previous=-1){const wave=Math.floor(depth/5);if(wave<2||wave===previous)return null;return {wave,target:Math.max(-1,Math.min(1,Math.round(x/.65)))*.65,at:wave*5+1.5,name:wave<4?"地球意志":"宇宙守衛"}}
export function resolveArcadeAttack(attack,x,skill){const dodge=Math.abs(x-attack.target)>.32;return {dodge,counter:dodge&&!!skill}}
