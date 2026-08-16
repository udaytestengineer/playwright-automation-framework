 const {test, expect} = require('@playwright/test');
 const {LogIn } = require('../Pages/LogIn.js');
 const {selectProduct}= require('../Pages/selectProduct.js')
 const {addToCart} = require('../Pages/addToCart');
 //const dataSet = JSON.parse(JSON.stringify(require("../utils/Testdata.json")));
 const dataSet = require("../utils/Testdata.json");

 for(const data of dataSet){
 test(`Product Added for ${data.product}`, async({page})=>{

    const login = new LogIn(page);
    const selectproduct = new selectProduct(page);
    const addtocart = new addToCart(page);
    await login.goTo();
    await login.validLogin(data.username, data.password)

    await selectproduct.select(data.product)
    await addtocart.goToAddToCart();
     
    await page.pause();

 })
 }