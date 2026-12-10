
import { BrowserContext, Page } from '@playwright/test';
import { WebUtil } from '../../utils/webutils';

export class BasePage {

    protected page: Page;
    protected context: BrowserContext;
    protected web: WebUtil;

    constructor(page: Page, context: BrowserContext) {

        this.page = page;
        this.context = context;

        // Initialize WebUtil for current page
        this.web = new WebUtil(this.page);
    }

    // =====================================
    // Navigation Methods
    // =====================================

    async navigateTo(url: string): Promise<void> {
        await this.web.openUrl(url);
    }

    async getCurrentURL(): Promise<string> {
        return this.web.getCurrentURL();
    }

    async getPageTitle(): Promise<string> {
        return this.web.getPageTitle();
    }

    async maximizeWindow(): Promise<void> {
        await this.web.maximize();
    }

    // =====================================
    // Window / Tab Handling
    // =====================================

    async getAllWindows(): Promise<Page[]> {
        return this.context.pages();
    }

    async getWindowCount(): Promise<number> {
        return this.context.pages().length;
    }

    async switchToWindowByTitle(title: string): Promise<BasePage> {

        const targetPage =
            await this.web.switchToWindowByTitle(this.context, title);

        return new BasePage(targetPage, this.context);
    }

    async switchToWindowByPartialTitle(title: string): Promise<BasePage> {

        const targetPage =
            await this.web.switchToWindowByTitle(this.context, title);

        return new BasePage(targetPage, this.context);
    }

    async waitForNewWindow(trigger: () => Promise<unknown>): Promise<BasePage> {

        const newPage = await this.web.waitForNewWindow(
            this.context,
            trigger
        );

        return new BasePage(newPage, this.context);
    }

    async closeCurrentWindow(): Promise<void> {
        await this.web.closeWindow();
    }

    async closeAllWindows(): Promise<void> {
        await this.web.quit(this.context);
    }

    // =====================================
    // Page Access
    // =====================================

    getPage(): Page {
        return this.page;
    }

    getContext(): BrowserContext {
        return this.context;
    }

    getWebUtil(): WebUtil {
        return this.web;
    }
}
