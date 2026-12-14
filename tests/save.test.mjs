import test from "node:test";import assert from "node:assert/strict";import {encodeSave,decodeSave,loadSave,persistSave,preferences} from "../lib/save.mjs";
const p={coins:100,level:2,runs:3};
test("legacy migration and versioned roundtrip",()=>{assert.equal(decodeSave(JSON.stringify(p)).profile.coins,100);assert.equal(decodeSave(encodeSave(p,6)).best,6)});
test("reject malformed or future save",()=>{for(const s of ["bad",'{"coins":-1,"level":0,"runs":0}','{"version":99}'])assert.throws(()=>decodeSave(s))});
test("recover backup after corrupt primary",()=>{const m=new Map();const s={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};persistSave(s,p,2);persistSave(s,{...p,coins:200},3);m.set("urine-save-v2","bad");assert.equal(loadSave(s).profile.coins,100)});
test("sanitize equipment and preferences",()=>{assert.equal(decodeSave(encodeSave({...p,equipped:99})).profile.equipped,0);assert.deepEqual(preferences('{"language":"en","volume":2}'),{language:"en",volume:1})});
