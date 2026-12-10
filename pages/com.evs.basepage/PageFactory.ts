
import { Page, BrowserContext } from '@playwright/test';

import { BasePage } from './BasePage';
import { LoginPage } from '../com.evs.web/loginpage';
import { HomePage } from '../com.evs.web/homepage';
import { WebAutomation } from '../com.evs.web/automation';

export class PageFactory {

    static getBasePage(
        page: Page,
        context: BrowserContext
    ): BasePage {

        return new BasePage(page, context);
    }

    static getLoginPage(
        page: Page,
        context: BrowserContext
    ): LoginPage {

        return new LoginPage(page, context);
    }

    static getHomePage(
        page: Page,
        context: BrowserContext
    ): HomePage {

        return new HomePage(page, context);
    }
    static getWebAutomation(
        page: Page,
        context: BrowserContext
    ): WebAutomation {

        return new WebAutomation(page, context);
    }
}
