import test from "node:test";import assert from "node:assert/strict";import {chapterAt,milestones} from "../lib/chapters.mjs";
test("chapter boundaries",()=>assert.deepEqual([0,1.99,2,6,12,20].map(chapterAt),[0,0,1,2,3,4]));
test("first breakthrough rewards only once",()=>{assert.deepEqual(milestones({},6),{chapter:2,bonus:300});assert.deepEqual(milestones({chapter:2},6),{chapter:2,bonus:0});assert.deepEqual(milestones({chapter:2},2),{chapter:2,bonus:0})});
