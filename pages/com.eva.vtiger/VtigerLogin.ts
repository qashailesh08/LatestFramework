import { expect, Locator, Page } from "@playwright/test";
import { WebUtil } from "../../utils/webutils";

export class VtigerLogin {

    private readonly webutil: WebUtil;
    readonly username: Locator;
    readonly userpassword: Locator;
    readonly colortheme: Locator;
    readonly loginButton: Locator;


    constructor(page: Page) {
        this.webutil = new WebUtil(page);
        this.username = page.locator("//input[@name='user_name']");
        this.userpassword = page.locator("//input[@name='user_password']")
        this.colortheme = page.locator("//select[@name='login_theme']");
        this.loginButton = page.locator("//input[@name='Login']");

    }


    async openURLs(): Promise<void> {
        await this.webutil.openUrl("http://localhost:8888/index.php?action=Login&module=Users");
        this.webutil.verifyTitle("vtiger CRM 5 - Commercial Open Source CRM", "Login Page Title")
    }
    async logindata(user: string, password: string, colortheme: string): Promise<void> {
        // UserName~
        await this.webutil.inputValue(this.username, user, "User Name");

        await this.webutil.verifyAttribute(this.username, 'value', 'admin', 'Check Username');  // passed
        // Password
        await this.webutil.inputValue(this.userpassword, password, "User Password");
        await this.webutil.verifyAttribute(this.userpassword, "value", "shailesh", "Check Password");
        await this.webutil.verifyPasswordMasked(this.userpassword);
        // Color Theme
        await this.webutil.selectByVisibleText(this.colortheme, colortheme, "Color Theme")
        await this.webutil.verifyFirstSelectedOption(this.colortheme, "bluelagoon", "Check Color-Theme")
        // Submit Button
        await this.webutil.click(this.loginButton, "Login Button");

    }
}