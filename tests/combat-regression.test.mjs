import test from "node:test";
import assert from "node:assert/strict";
import {collide} from "../lib/obstacles.mjs";
import {collectCombo} from "../lib/runner.mjs";
import {bosses,attackLane,dodgeDamage,precisionStrike,teamStrike,bossRewards} from "../lib/bosses.mjs";
test("obstacle rewards cannot be collected twice and insufficient energy stops flight",()=>{const route=[{id:"a",depth:3,x:0,r:.3,cost:18,reward:20}];assert.deepEqual(collide(2,4,0,17,[],route),{depth:3,energy:0,hits:[],coins:0});assert.equal(collide(2,4,0,100,["a"],route).coins,0);assert.equal(collide(2,4,0,100,["previous"],route).coins,35)});
test("energy pickup combo gives both energy and third-hit bonus",()=>{assert.deepEqual(collectCombo(2,true,1),{streak:3,coins:15,energy:25})});
test("boss dodge and precision counter conserve energy and increase damage",()=>{const b=bosses[1],target=attackLane(0);assert.equal(dodgeDamage(b.id,"",.65,target),0);assert.equal(dodgeDamage(b.id,"",0,target),12);assert.equal(precisionStrike(.65,target,true,"drill"),true);const normal=teamStrike(b,b.hp,100,[],.05),counter=teamStrike(b,b.hp,100,[],.05,"weakpoint");assert.ok(counter.hp<normal.hp);assert.ok(counter.energy>=0);assert.equal(precisionStrike(.65,target,false,"drill"),false)});
test("boss first-clear rewards cannot be farmed repeatedly",()=>{const first=bossRewards({},["earth","earth"]);assert.equal(first.bonus,1000);assert.equal(bossRewards(first,["earth"]).bonus,0)});
