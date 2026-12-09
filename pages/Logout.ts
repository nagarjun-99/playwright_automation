import { expect, Page } from "@playwright/test";
 
export class LogoutPage {
 
readonly openMenu;
readonly logoutbtn;
readonly usernamefield;
 
constructor(page:Page){
this.openMenu=page.getByText("Open Menu")
this.logoutbtn=page.getByText("Logout")
this.usernamefield=page.getByPlaceholder("Username")
}
 
async logoutfromapplication(){
    await  this.openMenu.click();
    await  this.logoutbtn.click();
    await expect(this.usernamefield).toBeVisible();
}
 
}