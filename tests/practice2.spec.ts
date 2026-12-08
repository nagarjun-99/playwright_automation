import {test,expect,Page} from '@playwright/test';
import path from 'path';

//before the start of each test
 
test.beforeEach(async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/') //launch the url
    await page.waitForTimeout(2000) //giving short delay
});
test('verify Sunday monday checkbox',async({page})=>{
     await page.locator("input[id='name']").fill("Test Automation")
     await page.locator("input[id='email']").fill("TestAutomation@Automation.com")
     await page.locator("input[id='phone']").fill("1234567890")
     await page.locator("#Address").fill("Test Automation")
     await page.waitForTimeout(2000)
    await page.locator('#sunday').scrollIntoViewIfNeeded();
   const Malecheckbox= page.locator("input[id='male']");
    Malecheckbox.check(); //for checkbox to check
    await page.waitForTimeout(2000)
    expect(Malecheckbox).toBeChecked(); //to verify this checkbox is checked 
await page.waitForTimeout(2000)
const Sundaycheckbox= page.locator("input[id='sunday']");
Sundaycheckbox.check();
await page.waitForTimeout(2000)
 expect(Sundaycheckbox).toBeChecked();
});