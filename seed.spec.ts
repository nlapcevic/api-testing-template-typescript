import { test, expect } from '@playwright/test';

  test('seed', async ({ page }) => {
    await page.goto(process.env.TEST_BASE_URL!)

    });
