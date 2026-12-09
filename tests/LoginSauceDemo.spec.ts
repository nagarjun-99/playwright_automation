import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/Logout';
import {AddToCartPage} from '../pages/AddToCartPage';
 
 
test.beforeEach(async({page})=>{
    const loginpage=new LoginPage(page);
  await loginpage.goto();
  await loginpage.login("standard_user","secret_sauce")
 
});
 
 
test('Login and verify product',async({page})=>{
        const loginpage=new LoginPage(page);
        await loginpage.loginverification();
})
test('Add and confirm Product',async({page})=>{
    const addProduct=new AddToCartPage(page);
    await addProduct.addtoCart();
    await addProduct.verifyCart();
    await addProduct.checkout();
    await addProduct.finishorder();
 await page.waitForTimeout(3000);
});
 
test.afterEach(async({page})=>{
  const logout=new LogoutPage(page);
  await logout.logoutfromapplication();
  await page.waitForTimeout(3000);
});
 