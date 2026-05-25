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
  const labels = await page.$$eval('label', els => els.map(e => e.innerText.trim()));
  console.log('labels:', labels);
  const placeholders = await page.$$eval('input[placeholder]', els => els.map(e => ({ placeholder: e.placeholder, type: e.type, name: e.name })));
  console.log('placeholders:', placeholders);
  const buttons = await page.$$eval('button', els => els.map(e => e.innerText.trim()));
  console.log('buttons:', buttons);
  await browser.close();
})();