
import { test, expect, type BrowserContext, type Page } from '@playwright/test';

async function waitForNewWindow(
    context: BrowserContext,
    trigger: () => Promise<unknown>
): Promise<Page> {
    const newPagePromise = context.waitForEvent('page');

    await trigger();

    const newPage = await newPagePromise;

    await newPage.waitForURL(
        url => url.href !== 'about:blank',
        {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        }
    );

    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
}

test.skip('Handle multiple browser windows @sanity', async ({ page, context }) => {
    await page.goto('https://demoqa.com/browser-windows');

    const parentTitle = await page.title();
    expect(parentTitle).toBe('demosite');

    const newPage = await waitForNewWindow(context, async () => {
        await page.getByRole('button', { name: 'New Window', exact: true }).click();
    });

    await expect(newPage).toHaveURL(/.*sample/);
    await expect(newPage.locator('h1')).toHaveText('This is a sample page');

    await newPage.close();
});

