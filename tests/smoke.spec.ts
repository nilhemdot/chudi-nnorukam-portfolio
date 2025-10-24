import { expect, test } from '@playwright/test';

test.describe('Landing Page Smoke Tests', () => {
	test('home page loads successfully', async ({ page }) => {
		await page.goto('/');
		await expect(page).toHaveTitle(/50 Agent-Ready Prompt/);
	});

	test('page has main heading', async ({ page }) => {
		await page.goto('/');
		const heading = page.getByRole('heading', {
			name: /50 Agent-Ready Prompt & Workflow Templates/i
		});
		await expect(heading).toBeVisible();
	});

	test('page is responsive', async ({ page }) => {
		await page.goto('/');
		// Test mobile viewport
		await page.setViewportSize({ width: 375, height: 667 });
		await expect(page.locator('body')).toBeVisible();

		// Test desktop viewport
		await page.setViewportSize({ width: 1920, height: 1080 });
		await expect(page.locator('body')).toBeVisible();
	});
});
