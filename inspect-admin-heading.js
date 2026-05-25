const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await page.waitForSelector('text=Dashboard', { timeout: 20000 });
  await page.click('text=Admin');
  await page.waitForTimeout(3000);
  const headingText = await page.$$eval('h1,h2,h3,h4,h5,h6', els => els.map(e => ({tag:e.tagName, text:e.innerText.trim()})));
  console.log('headings:', headingText);
  const roleHeadings = await page.$$eval('[role="heading"]', els => els.map(e => ({role: e.getAttribute('role'), text:e.innerText.trim()})));
  console.log('role headings:', roleHeadings);
  const url = page.url();
  console.log('url=', url);
  await browser.close();
})();