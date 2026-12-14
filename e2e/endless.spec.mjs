import {test,expect} from "@playwright/test";
test("opt-in endless mode crosses Earth boundary",async({page})=>{
 test.setTimeout(180000);
 await page.addInitScript(()=>localStorage.setItem("urine-save-v2",JSON.stringify({version:2,profile:{coins:5000,level:500,runs:0,stats:{capacity:100,density:100,efficiency:100}},best:0})));
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/");
 const mode=page.getByRole("checkbox",{name:"宇宙無盡模式"});
 await expect(mode).not.toBeChecked();await mode.check();
 const launch=page.getByRole("button",{name:"按住蓄力，放開發射"});
 await expect(launch).toBeEnabled();await launch.focus();await page.keyboard.down("Space");await page.waitForTimeout(1850);await page.keyboard.up("Space");
 await expect.poll(async()=>{const text=await page.locator(".ua-result strong").textContent({timeout:1000}).catch(()=>null);return parseFloat(text)||0},{timeout:150000}).toBeGreaterThan(20);
 expect(errors).toEqual([]);
});
