const {LogIn} = require('./Pages/LogIn');
const {selectProduct}= require('./selectProduct');

class POManager {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.logIn = new LogIn(this.page);
    this.selectproduct = new selectProduct(this.page);
  }

  getLoginPage() {
    return this.logIn;
  }
  getselectProduct(){
    return this.selectproduct;
  }
}
module.exports = {POManager};