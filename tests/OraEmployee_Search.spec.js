const { test, expect } = require('@playwright/test');
test('OrangeHRM Employee Search', async ({ page }) => {
  // Login
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  // Dashboard Verify
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.locator('h6')).toContainText('Dashboard');
  // PIM Module Open
  await page.getByText('PIM').click();
  // PIM Page Verify
  await expect(page).toHaveURL(/pim/);
  // Employee Name Search
  await page.locator('input[placeholder="Type for hints..."]').first().fill('John');
  // Search Button
  await page.getByRole('button', { name: 'Search' }).click();
  // Wait for Results
  await page.waitForTimeout(3000);
});