import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

test.describe('Authentication Scenarios', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        await loginPage.goto();
    });

    test('Successful Login - standard_user', async () => {
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.assertPageLoaded();
    });

    test('Locked Out User', async () => {
        await loginPage.login('locked_out_user', 'secret_sauce');
        await loginPage.assertErrorMessage(
            'Epic sadface: Sorry, this user has been locked out.'
        );
    });

    test('Invalid Password', async () => {
        await loginPage.login('standard_user', 'wrong_password');
        await loginPage.assertErrorMessage(
            'Epic sadface: Username and password do not match any user in this service'
        );
    });

    test('Login as problem_user should redirect to inventory page', async ({ page }) => {
        await loginPage.login('problem_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('Login as performance_glitch_user should redirect to inventory page', async ({ page }) => {
        await loginPage.login('performance_glitch_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('Login as error_user should redirect to inventory page', async ({ page }) => {
        await loginPage.login('error_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('Login as visual_user should redirect to inventory page', async ({ page }) => {
        await loginPage.login('visual_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory.html/);
    });
});
