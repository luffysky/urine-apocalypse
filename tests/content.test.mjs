import test from "node:test";import assert from "node:assert/strict";import {voices,events,news,complaints,runContent} from "../lib/content.mjs";
test("MVP content counts",()=>assert.deepEqual([voices.length,events.length,news.length,complaints.length],[30,5,10,3]));
test("voices do not repeat or exceed reached depth",()=>{let p={};for(let i=0;i<6;i++){const x=runContent(p,0,()=>0);assert.equal(x.voice.depth,0);p=x.profile}assert.equal(runContent(p,0,()=>0).voice,null)});
test("event reward and ending achievement",()=>{const x=runContent({},20,()=>0);assert.equal(x.bonus,30);assert.ok(x.profile.achievements.includes("人機共犯"));assert.ok(x.complaint)});
