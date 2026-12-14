import test from "node:test";import assert from "node:assert/strict";import {multiplier,depthForEnergy,remainingEnergy,advanceDepth} from "../lib/physics.mjs";
test("charge boundaries",()=>assert.deepEqual([0,29,30,60,90,96,97,100].map(multiplier),[.5,.5,1,1.5,2.5,2.5,.8,.8]));
test("layer boundaries",()=>{assert.equal(depthForEnergy(0),0);assert.equal(depthForEnergy(24),2);assert.equal(depthForEnergy(94),4);assert.equal(depthForEnergy(224),6)});
test("energy conservation",()=>{for(const e of [50,80,100,150,250])assert.ok(Math.abs(remainingEnergy(e,depthForEnergy(e))-0)<1e-8)});
test("advance stops at limit",()=>{let d=0;for(let i=0;i<2000;i++)d=advanceDepth(d,50,.016);assert.equal(d,depthForEnergy(50))});

test("extended depth",()=>{assert.ok(depthForEnergy(250)>6);assert.equal(depthForEnergy(100000),20)});
