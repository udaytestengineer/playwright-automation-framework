class selectProduct {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.allProduct = page.locator(".inventory_item_name");
    }

    async select(product) {

        const count = await this.allProduct.count();

        for (let i = 0; i < count; i++) {

            const title = await this.allProduct.nth(i).textContent();

            if (title.includes(product)) {
                await this.allProduct.nth(i).click();
                break;
            }
        }
    }
}

module.exports = { selectProduct };