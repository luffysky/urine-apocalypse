import {test,expect} from "@playwright/test";
test("flight drag steering and keyboard skill debit",async({page},info)=>{
 test.setTimeout(60000);
 await page.addInitScript(()=>localStorage.setItem("urine-save-v2",JSON.stringify({version:2,profile:{coins:5000,level:100,runs:0},best:0})));
 await page.goto("/");
 const launch=page.getByRole("button",{name:"按住蓄力，放開發射"});
 await expect(launch).toBeEnabled();await launch.focus();await page.keyboard.down("Space");await page.waitForTimeout(1850);await page.keyboard.up("Space");
 await expect(page.locator(".ua-flight-overlay")).toBeVisible({timeout:20000});
 const world=page.locator(".ua-world");const b=await world.boundingBox();const x=b.x+b.width*.4,y=b.y+b.height*.45;
 if(info.project.name==="mobile"){const s=await page.context().newCDPSession(page);await s.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});await s.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:x+60,y}]});await s.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]})}else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+60,y,{steps:4});await page.mouse.up()}
 await expect.poll(async()=>Number(await page.getByRole("slider",{name:"瞄準／轉向"}).inputValue())).toBeGreaterThan(.2);
 await page.keyboard.press("1");await expect(page.getByText(/技能 SP 80\/100/)).toBeVisible();
});
