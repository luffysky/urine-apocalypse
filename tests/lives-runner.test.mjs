import test from "node:test";import assert from "node:assert/strict";import {runnerStep,runnerCollision} from "../lib/lives-runner.mjs";test("continuous movement and three distinct collisions",()=>{assert.ok(runnerStep(20,.05)>20);const route=[1,2,3].map(depth=>({id:String(depth),depth,x:0,r:.3}));assert.equal(runnerCollision(0,4,.65,route,[],3).lives,3);assert.equal(runnerCollision(0,1,0,route,[],3).lives,2);assert.equal(runnerCollision(0,4,0,route,["1"],2).lives,0)});
test("recovery protects lives and boost doubles travel",()=>{const route=[{id:"a",depth:1,x:0,r:.3}];assert.equal(runnerCollision(0,2,0,route,[],2,true).lives,2);assert.equal(runnerStep(0,.05,true),runnerStep(0,.05)*2)});

import {arcadeRoute} from "../lib/lives-runner.mjs";
import {generateSegment} from "../lib/runner.mjs";
test("arcade difficulty increases with bounded speed and leaves escape lanes",()=>{assert.ok(runnerStep(100,.05)-100>runnerStep(0,.05));assert.ok(runnerStep(1000,.05)-1000<.121);const r=arcadeRoute(generateSegment(2,()=>.5),2);assert.equal(new Set(r.obstacles.map(o=>o.kind)).size,4);for(const o of r.obstacles)assert.ok([-.65,0,.65].some(x=>Math.abs(x-o.x)>o.r))});

import {arcadeSupplies,applySupply} from "../lib/lives-runner.mjs";
test("supplies are bounded and preserve route positions",()=>{const base=generateSegment(1,()=>.5);const r=arcadeSupplies(base,1,()=>0);assert.equal(r.pickups[8].kind,2);assert.equal(r.pickups[14].kind,3);assert.equal(r.pickups[8].x,base.pickups[8].x);assert.deepEqual(applySupply(2,3,false),{lives:3,shield:false});assert.deepEqual(applySupply(2,1,true),{lives:2,shield:true});assert.deepEqual(applySupply(3,2,false),{lives:2,shield:true})});
