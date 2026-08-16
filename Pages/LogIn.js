class LogIn {

      /**
   * @param {import('playwright').Page} page
   */
    constructor(page) {
        this.page = page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.lgnBtn = page.locator("#login-button");
    }

    async goTo() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async validLogin(username, password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.lgnBtn.click();
    }
}

module.exports = {LogIn};