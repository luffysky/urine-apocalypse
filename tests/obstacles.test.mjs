import test from "node:test";import assert from "node:assert/strict";import {collide} from "../lib/obstacles.mjs";
test("swept collision detects obstacle despite large depth step",()=>{const x=collide(2,5,-.65,100);assert.deepEqual(x.hits,["pipe"]);assert.equal(x.energy,82);assert.equal(x.coins,20)});
test("center route avoids obstacles and broken objects cannot pay twice",()=>{assert.equal(collide(2,5,0,100).coins,0);assert.equal(collide(2,5,-.65,100,["pipe"]).coins,0)});
test("insufficient energy stops at obstacle and subsequent destruction earns chain bonus",()=>{assert.equal(collide(2,5,-.65,10).depth,3);assert.equal(collide(6,8,.65,100,["pipe"]).coins,75)});
