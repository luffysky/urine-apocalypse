import test from "node:test";import assert from "node:assert/strict";import {bosses,strike,bossRewards} from "../lib/bosses.mjs";
test("boss damage and energy conservation",()=>{const b=bosses[0],x=strike(b,b.hp,100);assert.equal(x.hp,0);assert.ok(x.energy>0)});
test("armor and drill",()=>{const b=bosses[1];assert.ok(strike(b,b.hp,20,"drill").damage>strike(b,b.hp,20).damage)});
test("first win only",()=>{assert.equal(bossRewards({},["toilet"]).bonus,150);assert.equal(bossRewards({bossWins:["toilet"]},["toilet"]).bonus,0)});
