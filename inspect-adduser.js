const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForSelector('text=Dashboard', { timeout: 15000 });
  await page.click('text=Admin');
  await page.waitForSelector('text=System Users', { timeout: 15000 });
  await page.click('text=Add');
  await page.waitForSelector('text=User Role', { timeout: 15000 });
  const selectTexts = await page.$$eval('.oxd-select-text', els => els.map(e => ({ text: e.innerText.trim(), html: e.outerHTML }))); 
  console.log('selectTexts count:', selectTexts.length);
  console.log(JSON.stringify(selectTexts, null, 2));
  await browser.close();
})();