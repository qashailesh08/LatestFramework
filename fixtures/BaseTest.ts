
import { test as base, expect } from '@playwright/test';

import { BasePage } from '../pages/com.evs.basepage/BasePage';
import { LoginPage } from '../pages/com.evs.web/loginpage';
import { HomePage } from '../pages/com.evs.web/homepage';

import { PageFactory } from '../pages/com.evs.basepage/PageFactory';
import { WebAutomation } from '../pages/com.evs.web/automation';

type FrameworkFixtures = {

    basePage: BasePage;
    loginPage: LoginPage;
    homePage: HomePage;
    web: WebAutomation;
};

export const test = base.extend<FrameworkFixtures>({

    basePage: async ({ page, context }, use) => {

        const basePage = PageFactory.getBasePage(
            page,
            context
        );

        await use(basePage);

    },

    loginPage: async ({ page, context }, use) => {

        const loginPage = PageFactory.getLoginPage(
            page,
            context
        );

        await use(loginPage);

    },

    homePage: async ({ page, context }, use) => {

        const homePage = PageFactory.getHomePage(
            page,
            context
        );

        await use(homePage);

    },

    web: async ({ page, context }, use) => {

        const web = PageFactory.getWebAutomation(
            page,
            context
        );

        await use(web);

    }

});

export { expect };
