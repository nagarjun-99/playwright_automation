import {test, expect} from '@playwright/test';
test('Login and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click() //used to click on login button
     await expect(page.getByText('Products')).toBeVisible();
 
     //Add Product to the Cart
     await page.waitForTimeout(3000);
     await page.locator('#add-to-cart-sauce-labs-backpack').click();
 await page.waitForTimeout(3000);
     await expect(page.getByText('Remove')).toBeVisible();
     await page.locator('.shopping_cart_link').click();
     expect(await page.getByText('Checkout')).toBeEnabled();
     await page.getByText('Checkout').click();
 
     //entering the details
     await page.getByPlaceholder('First Name').fill('Allu Krishna')
     await page.getByPlaceholder('Last Name').fill('Aruna')
     await page.locator('#postalCode').fill('12121')
 
     await page.locator('#continue').click()
 
});
 test('Login with invalid user',async({page})=>{
     await page.goto('https://www.saucedemo.com/');
     await expect(page.getByText('Swag Labs')).toBeVisible();
     await page.getByPlaceholder('Username').fill('locked_out_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click()
   
     await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
     await expect(page.getByRole('button',{name:'Dismiss error'})).toBeVisible();
 
 
});