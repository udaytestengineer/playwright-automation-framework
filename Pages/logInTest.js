import{expect} from "@playwright/test";
class logInTest{

    constructor(page){
        this.page =page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.lgnBtn = page.locator('[data-test="login-button"]');
        this.successLgn = page.locator(".app_logo");
        this.menu = page.locator("#react-burger-menu-btn");
        this.logOut = page.locator("#logout_sidebar_link");
        this.lgoutSuccess = page.locator(".login_logo");
    }

    async goTo(){
        await this.page.goto("https://www.saucedemo.com/", { waitUntil: 'networkidle' });
        await this.username.waitFor({ state: 'visible', timeout: 10000 });
    }
    async login(username, password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.lgnBtn.click();
    }
    async verifyLogin(){
        const text = await this.successLgn.textContent();
        await expect(text).toContain("Swag Labs");
    }
    async logout(){
        await this.menu.click();
        await this.logOut.click();
    }
    async verifyLogOut(){
        const logOutText = await this.lgoutSuccess.textContent();
        await expect(logOutText).toContain("Swag Labs");
    }

}

module.exports = {logInTest};