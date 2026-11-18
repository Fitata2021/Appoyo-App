import { expect, test } from '@playwright/test';

test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Appoyo' }).first()).toBeVisible();
  await expect(page.getByText('Acompañamiento emocional')).toBeVisible();
});
