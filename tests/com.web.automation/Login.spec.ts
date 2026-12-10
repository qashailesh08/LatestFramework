
import { test, expect } from '../../fixtures/BaseTest';
// this is a AI Generated scripts use and check is it running?
test.describe('Login Test Suite', () => {

    test('Verify valid login', async ({ loginPage }) => {

        // Navigate
        await loginPage.navigateTo(
            'https://www.saucedemo.com/'
        );

        // Login
        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        // Verify
        await expect(
            loginPage.getPage()
        ).toHaveURL(/inventory/);

        await expect(
            loginPage.getPage().locator('.title')
        ).toHaveText('Products');

    });

});
