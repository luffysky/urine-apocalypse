export const voices=[
["馬桶","我只是來上班的。"],["水箱","別把我也帶走！"],["磁磚","我才剛鋪好。"],["地板","樓下會投訴的。"],["水管","這不是我的工作範圍。"],["土壤","今天的降雨有點奇怪。"],
["蚯蚓","我的房子呢？"],["混凝土","我的抗壓報告是假的嗎？"],["地下電纜","請勿斷電。"],["礦石","我埋了幾億年欸。"],["花崗岩","這合理嗎？"],["玄武岩","我不想再當岩石了。"],
["水晶","不要碰我的稜角。"],["地殼","請停止施工。"],["地下水","你不要過來啊。"],["岩漿","到底誰比較燙？"],["地幔","上面發生什麼事？"],["地核","警告，核心壓力異常。"],
["鐵元素","我不是吸管。"],["地球意志","我們什麼仇什麼怨？"],["重力","我快拉不住了。"],["地球","幹！"],["月球","鄰居怎麼不見了？"],["太陽","不要熄滅我。"],
["外星人","我要驗牌！"],["母艦","這不是已知武器。"],["宇宙裁判","請出示武器許可證。"],["衛星","訊號中斷前我想說……"],["玩家","GPT想的。"],["宇宙","請遵守公共衛生規則。"]
].map(([speaker,line],i)=>({id:"v"+i,speaker,line,depth:[0,2,6,12,20][Math.floor(i/6)]}));
export const events=[["礦脈發現",30],["地下失物",20],["神秘補給",40],["研究津貼",50],["宇宙賠償",60]].map(([name,coins],i)=>({id:"e"+i,name,coins}));
export const news=["市民廁所出現不明震動","地下管線集體申請退休","地質學家宣布重寫教科書","礦業公司發現全新開採方式","地震儀要求加薪","地核發布高溫警報","天文台發現地球形狀異常","外星艦隊緊急撤離","月球尋找新鄰居","宇宙衛生署召開記者會"];
export const complaints=["地下設施管理局：請賠償管線。","外星文明：要求退還母艦。","宇宙衛生署：請勿隨地排尿。"];
export function runContent(profile,depth,random=Math.random){const seen=new Set(profile.voices||[]);const available=voices.filter(v=>v.depth<=depth&&!seen.has(v.id));const voice=available.length?available[Math.min(available.length-1,Math.floor(random()*available.length))]:null;if(voice)seen.add(voice.id);const event=random()<.25?events[Math.min(events.length-1,Math.floor(random()*events.length))]:null;const tier=depth>=20?4:depth>=12?3:depth>=6?2:depth>=2?1:0;const headline=news[tier*2+(random()<.5?0:1)];const complaint=depth>=20?complaints[1+Number(random()<.5)]:depth>=2&&random()<.2?complaints[0]:null;const achievements=[...new Set([...(profile.achievements||[]),...(depth>=20?["人機共犯"]:[])])];return {voice,event,headline,complaint,bonus:event?.coins||0,profile:{...profile,voices:[...seen],achievements,news:[...new Set([...(profile.news||[]),headline])],complaints:[...new Set([...(profile.complaints||[]),...(complaint?[complaint]:[])])]}}}

export const achievementRules=[
["初次發射",p=>p.runs>=1],["熟能生巧",p=>p.runs>=10],["完美一滴",(_,c)=>c.charge>=90&&c.charge<=96],["地下探險家",(_,c)=>c.depth>=2],["地殼征服者",(_,c)=>c.depth>=6],["核心訪客",(_,c)=>c.depth>=12],["人機共犯",(_,c)=>c.depth>=20],["馬桶終結者",p=>p.bossWins?.includes("toilet")],["地球的宿敵",p=>p.bossWins?.includes("earth")],["星際拒絕往來戶",p=>p.bossWins?.includes("mothership")],["萬物聆聽者",p=>p.voices?.length>=10],["宇宙富豪",p=>p.coins>=1000]];
export function collectAchievements(p,c){return [...new Set([...(p.achievements||[]),...achievementRules.filter(([,rule])=>rule(p,c)).map(([name])=>name)])]}
export function liveVoice(depth,seen,lastAt,now){if(now-lastAt<2200)return null;return voices.filter(v=>v.depth<=depth&&!seen.includes(v.id)).sort((a,b)=>b.depth-a.depth)[0]||null}
export function flightEvent(random=Math.random){if(random()>=.25)return null;const options=[{name:"神秘補給",energy:35},{name:"地下亂流",energy:-15},{name:"能量共振",energy:50}];return options[Math.min(2,Math.floor(random()*3))]}
