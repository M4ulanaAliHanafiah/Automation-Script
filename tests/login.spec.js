// tests/dashboard.spec.js
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // ARRANGE
  await page.goto('/web/index.php/dashboard/index');
});

test('dashboard muncul setelah login', async ({ page }) => {
  // ASSERT
  await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Dashboard');
});

test('user bisa buka menu Admin', async ({ page }) => {
  // ACT
  await page.locator("a[href*='viewAdminModule']").click();

  // ASSERT
  await expect(page).toHaveURL(/.*admin.*/);
});