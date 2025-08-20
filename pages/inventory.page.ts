import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) { }

  async assertPageLoaded() {
    await expect(this.page.locator('[data-test="inventory-container"]')).toBeVisible();
  }
  
  async sortProducts(option: 'az' | 'za' | 'lohi' | 'hilo') {
    // Dropdown options in Swaglabs are:
    // az = Name (A to Z)
    // za = Name (Z to A)
    // lohi = Price (low to high)
    // hilo = Price (high to low)
    await this.page.selectOption('[data-test="product-sort-container"]', option);
  }

  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
    return priceTexts.map(p => parseFloat(p.replace('$', '')));
  }

  async assertSortedLowToHigh() {
    const prices = await this.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  }

  async assertSortedHighToLow() {
    const prices = await this.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  }
  async getAllProductNames(): Promise<string[]> {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async assertSortedAToZ() {
    const names = await this.getAllProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  }

  async assertSortedZToA() {
    const names = await this.getAllProductNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  }

}
