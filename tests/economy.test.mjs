import test from "node:test";import assert from "node:assert/strict";import {initial,launch,buyUpgrade,settle,buyStat,effectiveCharge,reward,equip,useSkill,unlock,skillEffect} from "../lib/economy.mjs";
test("free water and unaffordable drink",()=>{assert.equal(launch(initial(),0).energy,100);assert.equal(launch(initial(),1),null)});
test("paid drink deducts once",()=>{const x=launch({...initial(),coins:50},1);assert.equal(x.profile.coins,25);assert.equal(x.energy,125)});
test("upgrade deducts and boosts",()=>{const x=buyUpgrade({...initial(),coins:100});assert.equal(x.coins,0);assert.equal(x.level,1);assert.ok(Math.abs(launch(x,0).energy-120)<1e-8)});
test("settlement",()=>assert.equal(settle(initial(),6,93).coins,142));

test("new stats",()=>{const s=buyStat({...initial(),coins:100},"capacity");assert.equal(s.coins,0);assert.equal(s.stats.capacity,1);assert.ok(Math.abs(launch(s,0).energy-114)<1e-8)});
test("control and perception",()=>{assert.equal(effectiveCharge({stats:{control:2}},89),93);assert.equal(reward(6,93,{stats:{perception:1}}),146)});

test("equipment ownership",()=>{const s=equip({...initial(),coins:250},1);assert.equal(s.coins,0);assert.equal(launch(s,0).energy,120);assert.equal(equip(s,1).coins,0)});
test("skill SP budget",()=>{assert.deepEqual(useSkill(100,"boost"),{sp:80,energy:45});assert.equal(useSkill(19,"boost"),null);assert.equal(useSkill(30,"unknown"),null)});

test("evolution prerequisites and spending",()=>{const s={...initial(),ep:3};assert.equal(unlock(s,"drillMaster"),s);const a=unlock(s,"pierce");const b=unlock(a,"drillMaster");assert.equal(b.ep,0);assert.equal(skillEffect(b,"drill").energy,82.5);assert.equal(unlock(b,"pierce"),b)});
test("evolution points every third run",()=>{assert.equal(settle({...initial(),runs:2},2,50).ep,1)});
