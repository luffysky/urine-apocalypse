import test from "node:test";
import assert from "node:assert/strict";
import {generateRoute} from "../lib/runner.mjs";
import {collide} from "../lib/obstacles.mjs";
test("route varies with random source and avoids blocked pickup lanes",()=>{const a=generateRoute(()=>0),b=generateRoute(()=>.99);assert.notDeepEqual(a,b);for(const route of [a,b]){assert.equal(route.pickups.length,18);for(const p of route.pickups)for(const o of route.obstacles)if(Math.abs(p.depth-o.depth)<.5)assert.notEqual(p.x,o.x)}});
test("collision uses generated route",()=>{const r=generateRoute(()=>.5);assert.equal(collide(2,4,0,100,[],r.obstacles).hits.length,1);assert.equal(collide(2,4,.65,100,[],r.obstacles).hits.length,0)});

import {collectCombo,obstacleWarning} from "../lib/runner.mjs";
test("every third pickup rewards combo and misses reset it",()=>{assert.deepEqual(collectCombo(2,true,0),{streak:3,coins:25,energy:0});assert.equal(collectCombo(3,false,1).streak,0)});
test("warning only flags upcoming unbroken obstacle",()=>{const r=generateRoute(()=>.5).obstacles;assert.equal(obstacleWarning(r,1).id,r[0].id);assert.equal(obstacleWarning(r,1,[r[0].id]),null)});
