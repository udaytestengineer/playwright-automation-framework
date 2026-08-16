 const {base} = require('@playwright/test');
exports.test = base.test.extend(

    {
        testDataForOrder : 
        {
        username: "standard_user",
        password: "secret_sauce",
        product: "Sauce Labs Bike Light"
        }

    }

)