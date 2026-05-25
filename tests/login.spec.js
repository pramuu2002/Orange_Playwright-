const { test, expect } = require('@playwright/test');

test('Admin Search User Test', async ({ page }) => {

    // Open login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Login
    await page.locator('input[name="username"]').fill('Admin');

    await page.locator('input[name="password"]').fill('admin123');

    await page.locator('button[type="submit"]').click();

    // Verify Dashboard (allow more time for SPA to render)
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible({ timeout: 15000 });

    // Click Admin menu
    await page.getByRole('link', { name: 'Admin' }).click();

    // Verify Admin page
    await expect(
        page.getByText('System Users')
    ).toBeVisible({ timeout: 15000 });

    // ===============================
    // Enter Username
    // ===============================

    await page.locator('form input').first().fill('Pramudi');

    // ===============================
    // Select User Role
    // ===============================

    await page.locator('.oxd-select-text').first().click();

    await page.getByRole('option', { name: 'Admin' }).click();

    // ===============================
    // Employee Name
    // ===============================

    await page.getByPlaceholder('Type for hints...').fill('Ruwan');

    // Wait for suggestion dropdown to appear, then select first suggestion
    await page.locator('.oxd-autocomplete-option').first().waitFor({ state: 'visible', timeout: 5000 });
    await page.locator('.oxd-autocomplete-option').first().click();

    // ===============================
    // Select Status
    // ===============================

    await page.locator('.oxd-select-text').nth(1).click();

    await page.getByRole('option', { name: 'Enabled' }).click();

    // ===============================
    // Click Search Button
    // ===============================

    await page.getByRole('button', { name: 'Search' }).click();

    // ===============================
    // Validation
    // ===============================

    await expect(page.locator('.oxd-table')).toBeVisible();

    //add botton 
    const addButton = page.getByRole('button', { name: 'Add' });

    await expect(addButton).toBeVisible();

    // Click Add
    await addButton.click();


     // =====================================================
// USER ROLE
    // =====================================================

    const userRoleDropdown = page.locator('.oxd-select-text').nth(0);

    await userRoleDropdown.click({ force: true });

    await page.getByRole('option', { name: 'ESS' }).click({ force: true });

    // =====================================================
    // EMPLOYEE NAME
    // =====================================================

    const employeeField = page.getByPlaceholder('Type for hints...');

    // Use a more specific name to ensure correct employee suggestion
    await employeeField.fill('Amila');

    // Wait for suggestions
    await expect(
        page.locator('.oxd-autocomplete-option').first()
    ).toBeVisible();

    // Select first employee
    await page.locator('.oxd-autocomplete-option').first().click();

    // =====================================================
    // STATUS
    // =====================================================

    const statusDropdown = page.locator('.oxd-select-text').nth(1);

    await statusDropdown.click({ force: true });

    await page.getByRole('option', { name: 'Enabled' }).click({ force: true });

    // =====================================================
  // USERNAME
// =====================================================

const username = `TestUser${Date.now()}`;

const usernameInput = page.locator('input.oxd-input').nth(2);
await usernameInput.fill(username);

    // =====================================================
    // PASSWORD
    // =====================================================

    const passwordFields = page.locator('input[type="password"]');
    await passwordFields.nth(0).fill('Test@123');

    // =====================================================
    // CONFIRM PASSWORD
    // =====================================================

    await passwordFields.nth(1).fill('Test@123');

    // =====================================================
    // CLICK SAVE
    // =====================================================

    await page.getByRole('button', { name: 'Save' }).click();

    // =====================================================
    // VERIFY SUCCESS MESSAGE
    // =====================================================

    // Wait for success toast; if it's not shown, fall back to checking the user in the table
    let toastShown = false;
    try {
        await page.locator('.oxd-toast').waitFor({ state: 'visible', timeout: 15000 });
        toastShown = true;
    } catch (e) {
        // Toast didn't appear in time; we'll try to verify the user exists in the users table
    }

    if (toastShown) {
        await expect(page.locator('.oxd-toast')).toBeVisible();
    } else {
        // Fallback: if the current page is closed, open a new page and navigate there
        let fallbackPage = page;
        if (page.isClosed()) {
            fallbackPage = await page.context().newPage();
        }

        await fallbackPage.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers', { waitUntil: 'domcontentloaded', timeout: 30000 });
        await expect(fallbackPage.getByText('System Users')).toBeVisible({ timeout: 15000 });

        // Fill username filter and search
        await fallbackPage.getByPlaceholder('Search').fill(username);

        const searchButton = fallbackPage.getByRole('button', { name: 'Search' }).first();
        await expect(searchButton).toBeVisible({ timeout: 10000 });
        await searchButton.click({ force: true });

        // Wait for results and verify the username appears in the table
        await expect(fallbackPage.locator('.oxd-table')).toBeVisible({ timeout: 15000 });
        await fallbackPage.locator('.oxd-table').locator(`text=${username}`).first().waitFor({ state: 'visible', timeout: 10000 });
        const userCount = await fallbackPage.locator('.oxd-table').locator(`text=${username}`).count();
        expect(userCount).toBeGreaterThan(0);

        if (fallbackPage !== page) {
            await fallbackPage.close();
        }
    }

    console.log(`User ${username} added successfully (toastShown=${toastShown})`);

    // Keep browser open removed for automated runs

});