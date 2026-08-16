import { test, expect } from "@playwright/test";
import { logInTest } from "../Pages/logInTest.js";
 const newTestData = require ("../utils/newTestData.json");

test("Login flow", async ({ page }) => {
    const loginobject = new logInTest(page);
    await loginobject.goTo();
    await loginobject.login(newTestData.username, newTestData.password);
    await loginobject.verifyLogin();
    await loginobject.logout();
    await loginobject.verifyLogOut();
});