import { test, expect } from '@playwright/test';

// /C:/Users/GuyDJIKEN/qa-automation/ui-automation/tests/login.spec.ts

/**
 * Login test for https://vlc.kelmass.com/login/
 *
 * Credentials are read from environment variables:
 *  - VLC_USER (email/username)
 *  - VLC_PASS (password)
 *
 * Fallback values are placeholders — replace them or set env vars before running tests.
 */



test.describe('VLC Kelmass - login', () => {
    const baseUrl = 'https://vlc.kelmass.com/login/';

    test('should log in with valid credentials and see trainings', async ({ page }) => {
        await page.goto(baseUrl);

        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Log in' }).click();
        
        // Post-login assertions: page should not show the login form and should show a dashboard/logout/welcome element
        await expect(page.locator('.inventory_list')).toBeVisible();
        await expect(page.locator('.inventory_item')).toHaveCountGreaterThan(0);
                
    });

    test('should fail to log in with invalid credentials', async ({ page }) => {
        await page.goto(baseUrl);

        await page.getByPlaceholder('Username').fill('locked_out_user');
        await page.getByPlaceholder('Password').fill('wrong_password');
        await page.getByRole('button', { name: 'Log in' }).click();

        // Assert that an error message is displayed
        const error = page.locator('[data-test="error"]');
        await expect(error).toBeVisible();
        await expect(error).toContainText('Epic sadface');
    });
  
});