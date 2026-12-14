export function endingFor(depth,wins){return wins.includes("mothership")&&depth>=20?"apocalypse":depth>=20?"earthSurvives":null}
export function recordEnding(profile,id){if(!id)return profile;return {...profile,endings:[...new Set([...(profile.endings||[]),id])]}}
export function alienVerdict(wins,seen){return wins.includes("mothership")&&!seen?"外星人：我要驗牌！":null}
