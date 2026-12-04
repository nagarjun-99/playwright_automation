import {test,expect,Page} from '@playwright/test';
import path from 'path';

//before the start of each test
 
test.beforeEach(async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/') //launch the url
    await page.waitForTimeout(2000) //giving short delay
});

// test('verify static table size',async({page})=>{
 
//   const table = page.locator('table[name="BookTable"]')
   
//   await expect(table.locator('tr')).toHaveCount(7); //verifying the number of rows in the table
 
//   await expect(table.locator('th')).toHaveCount(4); //verifying the number of col in the table
 
//   await expect(table.locator('td')).toHaveCount(24);
//   await page.waitForTimeout(2000) 
 
//   await expect(table.locator('th')).toHaveText(['BookName','Author','Subject','Price'])
//  await page.waitForTimeout(2000) 
 
 
 
 
// });
test('verify subject in the table',async({page})=>{
  const subjects =page.locator('table[name="BookTable"] tr td:nth-child(3)')
 await page.waitForTimeout(2000) 
  await expect(subjects).toHaveText(['Selenium','Java','Javascript','Selenium','JAVA','Javascript'])
 await page.waitForTimeout(2000) 
});