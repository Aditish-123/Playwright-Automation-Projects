const { test, expect } = require('@playwright/test');
test('OrangeHRM Login Test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.locator('h6')).toContainText('Dashboard');
  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByText('Logout').click();
  await expect(page).toHaveURL(/login|auth/);
});