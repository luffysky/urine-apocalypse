import test from "node:test";import assert from "node:assert/strict";import {initial,launch,buyUpgrade,settle} from "../lib/economy.mjs";
test("free water and unaffordable drink",()=>{assert.equal(launch(initial(),0).energy,100);assert.equal(launch(initial(),1),null)});
test("paid drink deducts once",()=>{const x=launch({...initial(),coins:50},1);assert.equal(x.profile.coins,25);assert.equal(x.energy,125)});
test("upgrade deducts and boosts",()=>{const x=buyUpgrade({...initial(),coins:100});assert.equal(x.coins,0);assert.equal(x.level,1);assert.ok(Math.abs(launch(x,0).energy-112)<1e-8)});
test("settlement",()=>assert.equal(settle(initial(),6,93).coins,142));
