// global-setup.js
import { chromium } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';

async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    baseURL: 'https://opensource-demo.orangehrmlive.com',
  });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');

  // tunggu sampai bener-bener masuk dashboard, biar session valid
  await page.waitForURL('**/web/index.php/dashboard/index');

  await page.context().storageState({ path: 'storageState.json' });
  await browser.close();
}

export default globalSetup;