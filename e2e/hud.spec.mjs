import {test,expect} from "@playwright/test";
test("flight HUD and result restore navigation",async({page})=>{
 test.setTimeout(90000);
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/");
 const launch=page.getByRole("button",{name:"按住蓄力，放開發射"});
 await expect(launch).toBeEnabled();await launch.focus();await page.keyboard.down("Space");await page.waitForTimeout(1850);await page.keyboard.up("Space");
 await expect(page.locator(".ua-flight-overlay")).toBeVisible({timeout:20000});
 await expect(page.locator(".ua-run-score")).toBeVisible();
 await expect(page.locator(".ua-nav")).toBeHidden();
 await expect(page.locator(".ua-world canvas")).toBeVisible();
 await expect(page.locator(".ua-result")).toBeVisible({timeout:60000});
 await expect(page.locator(".ua-result-metrics")).toBeVisible();
 await expect(page.locator(".ua-flight-overlay")).toHaveCount(0);
 await expect(page.getByRole("button",{name:"商城",exact:true})).toBeEnabled();
 expect(errors).toEqual([]);
});
