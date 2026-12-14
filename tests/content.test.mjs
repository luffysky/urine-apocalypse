import test from "node:test";import assert from "node:assert/strict";import {voices,events,news,complaints,runContent,achievementRules,collectAchievements,liveVoice,flightEvent} from "../lib/content.mjs";
test("MVP content counts",()=>assert.deepEqual([voices.length,events.length,news.length,complaints.length],[30,5,10,3]));
test("voices do not repeat or exceed reached depth",()=>{let p={};for(let i=0;i<6;i++){const x=runContent(p,0,()=>0);assert.equal(x.voice.depth,0);p=x.profile}assert.equal(runContent(p,0,()=>0).voice,null)});
test("event reward and ending achievement",()=>{const x=runContent({},20,()=>0);assert.equal(x.bonus,30);assert.ok(x.profile.achievements.includes("人機共犯"));assert.ok(x.complaint)});

test("twelve achievements and no duplicates",()=>{assert.equal(achievementRules.length,12);const p={runs:1,achievements:["初次發射"]};assert.equal(collectAchievements(p,{depth:0,charge:93}).length,2)});
test("live voice priority and cooldown",()=>{assert.equal(liveVoice(12,[],0,1000),null);assert.equal(liveVoice(12,[],0,2300).depth,12);assert.notEqual(liveVoice(12,["v18"],0,2300).id,"v18")});
test("flight event probability and energy",()=>{assert.equal(flightEvent(()=>.5),null);assert.equal(flightEvent(()=>0).energy,35)});
