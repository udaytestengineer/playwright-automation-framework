class addToCart{

    /**
     *  @param {import('@playwright/test').Page} page
     */
    constructor(page){
        this.page =page;
        this.addToCart = this.page.locator(".shopping_cart_link");

    }

    async goToAddToCart(){
        await this.addToCart.click();
    }

}

module.exports = {addToCart};