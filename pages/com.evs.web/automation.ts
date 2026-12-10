import { BrowserContext, Locator, Page } from "@playwright/test";
import { BasePage } from "../com.evs.basepage/BasePage";


export class WebAutomation extends BasePage {
    // Locators
    readonly username: Locator;
    readonly useremail: Locator;
    readonly phone: Locator;
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.username = page.getByPlaceholder("Enter Name");
        this.useremail = page.getByPlaceholder("Enter EMail");
        this.phone = page.getByPlaceholder("Enter Phone");
    }

    async userd(){
        await this.web.inputValue(this.username,"shailesh","User TB")
    }

}