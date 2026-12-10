
import { Page, BrowserContext } from '@playwright/test';
import { BasePage } from "../com.evs.basepage/BasePage";


export class HomePage extends BasePage {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    // Locators
    private pageHeading = this.page.locator('h1');

    // Page Actions
    async getHeading(): Promise<string> {

        return await this.web.getText(
            this.pageHeading,
            'Home Page Heading'
        );
    }

}
