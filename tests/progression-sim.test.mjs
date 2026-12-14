import test from "node:test";import assert from "node:assert/strict";import {simulate,durationEstimate} from "../lib/progression-sim.mjs";
test("zero-start simulation progresses without negative coins",()=>{const h=simulate(100);assert.ok(h.length>1);assert.ok(h.every(x=>x.coins>=0));assert.ok(h.at(-1).depth>h[0].depth);console.log("Progression model:",JSON.stringify({runs:h.length,firstDepth:h[0].depth,lastDepth:h.at(-1).depth,cleared:h.at(-1).depth===20}))});

test("equipped strategy comparison",()=>{const h=simulate(100,"equipped");assert.ok(h.every(x=>x.coins>=0));console.log("Equipped progression:",JSON.stringify({runs:h.length,lastDepth:h.at(-1).depth,cleared:h.at(-1).depth===20}))});

test("tuned equipped route improves on 61-run baseline",()=>{const h=simulate(100,"equipped");assert.equal(h.at(-1).depth,20);assert.ok(h.length<61);console.log("Tuned duration scenarios:",JSON.stringify([30,45,60].map(s=>durationEstimate(h,s))))});
