const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on('close', () => console.log('page closed event fired'));
  try {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=Dashboard', { timeout: 15000 });
    await page.click('text=Admin');
    await page.waitForSelector('text=System Users', { timeout: 15000 });
    await page.click('text=Add');
    await page.waitForSelector('text=User Role', { timeout: 15000 });
    await page.locator('.oxd-select-text').first().click({ force: true });
    await page.getByRole('option', { name: 'ESS' }).click({ force: true });
    await page.getByPlaceholder('Type for hints...').fill('Amila');
    await page.locator('.oxd-autocomplete-option').first().waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('.oxd-autocomplete-option').first().click();
    await page.locator('.oxd-select-text').nth(1).click({ force: true });
    await page.getByRole('option', { name: 'Enabled' }).click({ force: true });
    await page.locator('input.oxd-input').nth(2).fill('TestUser' + Date.now());
    const passwordFields = page.locator('input[type="password"]');
    await passwordFields.nth(0).fill('Test@123');
    await passwordFields.nth(1).fill('Test@123');
    await page.click('button:has-text("Save")');
    console.log('clicked save');
    const hasToast = await page.locator('.oxd-toast').count();
    console.log('toast count after save', hasToast);
    const special = await page.isClosed();
    console.log('page.isClosed()', special);
    if (!page.isClosed()) {
      console.log('url after save', page.url());
      const content = await page.content();
      console.log('content length', content.length);
    }
  } catch (e) {
    console.error('error', e);
  } finally {
    await browser.close();
  }
})();