import test from "node:test";import assert from "node:assert/strict";import {bosses,strike,bossRewards,counterDamage,teamStrike} from "../lib/bosses.mjs";
test("boss damage and energy conservation",()=>{const b=bosses[0],x=strike(b,b.hp,100);assert.equal(x.hp,0);assert.ok(x.energy>0)});
test("armor and drill",()=>{const b=bosses[1];assert.ok(strike(b,b.hp,20,"drill").damage>strike(b,b.hp,20).damage)});
test("first win only",()=>{assert.equal(bossRewards({},["toilet"]).bonus,150);assert.equal(bossRewards({bossWins:["toilet"]},["toilet"]).bonus,0)});

test("correct counter reduces damage by 75 percent",()=>assert.equal(counterDamage("earth","drill"),3));
test("branches can fight without main energy",()=>{const x=teamStrike(bosses[0],35,0,[{energy:20,depth:0}],.05);assert.ok(x.hp<35);assert.ok(x.branches[0].energy<20);assert.equal(x.energy,0)});
