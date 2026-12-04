import {test, expect,Page} from '@playwright/test';
async function login(page:Page, username:string,password:string) {
    await page.goto('https://www.saucedemo.com/');
    // await expect(page).toHaveTitle(/saucedemo/);
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
 
     await page.getByPlaceholder('Username').fill(username) //entering the username using fill
     await page.locator('#password').fill(password)      //entering the password using fill inside locator we have written id
      await page.waitForTimeout(2000);
     await page.locator('#login-button').click() //used to click on login button
    
     await expect(page.getByText('Products')).toBeVisible();
}
 
test('Count total number of products',async({page})=>{
       
 await login (page,'standard_user','secret_sauce');
     const productNamescount=await page.locator('.inventory_item_name').count();
     console.log("Product name"+productNamescount);
     //verify the count
     expect(productNamescount).toBe(6);
     await page.locator('.product_sort_container').selectOption({index:1})
await page.waitForTimeout(2000);
     //await expect(page.getByText('Name (Z to A)')).toBeVisible();
     //await expect(page.locator('.product_sort_container')).toHaveValue('Price (low to high)')
await expect(page.locator('[data-test="active-option"]')).toHaveText('Name (Z to A)');
await page.getByText('Open Menu').click();
     await page.getByText('Dynamic Catalog').click();
     await page.getByText('Spinner').click();
 
     await expect(page.locator('.dynamic_catalog_spinner_grid')).toBeHidden();
      await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();   

});