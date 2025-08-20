import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) { }

    async goto() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.page.fill('[data-test="username"]', username);
        await this.page.fill('[data-test="password"]', password);
        await this.page.click('[data-test="login-button"]');

    }

    async assertErrorMessage(expectedMessage: string) {
        const errorLocator = this.page.locator('[data-test="error"]');
        await expect(errorLocator).toHaveText(expectedMessage);
    }
}
