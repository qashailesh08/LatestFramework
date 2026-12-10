
import { Page, BrowserContext } from '@playwright/test';
import { BasePage } from '../com.evs.basepage/BasePage';

export class LoginPage extends BasePage {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    // Locators
    private username = this.page.locator('#user-name');

    private password = this.page.locator('#password');

    private loginButton = this.page.locator('#login-button');

    // Login Action
    async login(
        user: string,
        pass: string
    ): Promise<void> {

        await this.web.inputValue(
            this.username,
            user,
            'Username'
        );

        await this.web.inputValue(
            this.password,
            pass,
            'Password'
        );

        await this.web.click(
            this.loginButton,
            'Login Button'
        );
    }

}
