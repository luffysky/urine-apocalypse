import test from "node:test";import assert from "node:assert/strict";import {clampAim,steer,steeringCost} from "../lib/steering.mjs";
test("aim bounds and invalid input",()=>{assert.equal(clampAim(3),1);assert.equal(clampAim(-3),-1);assert.equal(clampAim(NaN),0)});
test("steering is bounded and costs energy only on movement",()=>{const x=steer(0,1,.05);assert.equal(x,.25);assert.equal(steeringCost(0,x),1);assert.equal(steeringCost(x,x),0);assert.equal(steer(x,-1,0),x)});
