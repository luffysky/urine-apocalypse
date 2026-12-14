import test from "node:test";import assert from "node:assert/strict";import {translate,languages} from "../lib/i18n.mjs";import {voices,news,complaints,achievementRules} from "../lib/content.mjs";
test("three supported languages and fallback",()=>{assert.equal(languages.length,3);assert.equal(translate("en","遊戲"),"Play");assert.equal(translate("en","unknown"),"unknown")});
test("all narrative entries have English translations",()=>{for(const k of [...voices.flatMap(v=>[v.speaker,v.line]),...news,...complaints,...achievementRules.map(a=>a[0])])assert.notEqual(translate("en",k),k)});
