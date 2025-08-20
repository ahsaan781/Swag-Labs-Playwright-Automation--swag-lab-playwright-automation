import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

test.describe("Inventory Sorting Tests", async () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.assertPageLoaded();
    });

    test('Verify product sorting by price', async ({ page }) => {
        // Sort Low to High
        await inventoryPage.sortProducts('lohi');
        await inventoryPage.assertSortedLowToHigh();
        console.log(" Sorted Low to High")
    });

    test("High to Low Sorting On Cart Page", async ({ page }) => {
        // Sort High to Low
        await inventoryPage.sortProducts('hilo');
        await inventoryPage.assertSortedHighToLow();
        console.log(" Sorted High to Low")

    })

    test('Sort products from A to Z', async ({ page }) => {
        // Sort Products from A to Z
        await inventoryPage.sortProducts('az');
        await inventoryPage.assertSortedAToZ();
        console.log(" Sorted A to Z")
    });

    test('Sort products from Z to A', async ({ page }) => {
        // Sort Products from Z to A
        await inventoryPage.sortProducts('za');
        await inventoryPage.assertSortedZToA();
        console.log(" Sorted Z to A")
    });
})
