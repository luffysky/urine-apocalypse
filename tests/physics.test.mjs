import test from "node:test";import assert from "node:assert/strict";import {multiplier,depthForEnergy,remainingEnergy,advanceDepth,materialCost,stepPenetration} from "../lib/physics.mjs";
test("charge boundaries",()=>assert.deepEqual([0,29,30,60,90,96,97,100].map(multiplier),[.5,.5,1,1.5,2.5,2.5,.8,.8]));
test("layer boundaries",()=>{assert.equal(depthForEnergy(0),0);assert.equal(depthForEnergy(24),2);assert.equal(depthForEnergy(94),4);assert.equal(depthForEnergy(224),6)});
test("energy conservation",()=>{for(const e of [50,80,100,150,250])assert.ok(Math.abs(remainingEnergy(e,depthForEnergy(e))-0)<1e-8)});
test("advance stops at limit",()=>{let d=0;for(let i=0;i<2000;i++)d=advanceDepth(d,50,.016);assert.equal(d,depthForEnergy(50))});

test("extended depth",()=>{assert.ok(depthForEnergy(250)>6);assert.equal(depthForEnergy(100000),20)});

test("incremental material boundary",()=>assert.equal(materialCost(1,3),47));
test("drill reduces consumption",()=>{const a=stepPenetration(2,100,.05),b=stepPenetration(2,100,.05,.65);assert.equal(a.depth,b.depth);assert.ok(b.energy>a.energy)});
test("incremental exhaustion",()=>{const a=stepPenetration(2,.01,.05);assert.ok(a.energy<1e-8);assert.ok(a.depth>2)});

test("boss gate stops high energy without consuming beyond boundary",()=>{const x=stepPenetration(11.9,100000,.05,1,1,12);assert.equal(x.depth,12);assert.ok(x.energy>99900)});
