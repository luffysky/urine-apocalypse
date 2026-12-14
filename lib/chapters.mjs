export const chapters=[{name:"平凡的廁所",depth:0,reward:0,color:0x18202c},{name:"地下異變",depth:2,reward:100,color:0x30251e},{name:"地殼穿透",depth:6,reward:200,color:0x27232d},{name:"地球核心",depth:12,reward:500,color:0x512017},{name:"地球毀滅",depth:20,reward:1000,color:0x451320}];
export function chapterAt(depth){return chapters.reduce((n,c,i)=>depth>=c.depth?i:n,0)}
export function milestones(s,depth){const reached=chapterAt(depth),previous=s.chapter||0;const bonus=chapters.slice(previous+1,reached+1).reduce((n,c)=>n+c.reward,0);return {chapter:Math.max(previous,reached),bonus}}
