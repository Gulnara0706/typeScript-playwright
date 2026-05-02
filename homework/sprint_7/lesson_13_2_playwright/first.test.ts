import { expect, test } from '@playwright/test';
import { describe } from 'node:test';

describe('Check main page', () => {
  const url = 'https://freelance.quality-academy.ru';
  test('Check url main page', async ({ page }) => {
    await page.goto(url);
    await expect(page).toHaveURL(url);
  });

  test('Check title main page', async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole('heading', { name: 'Тренажерка для QA' })).toBeVisible();
    await expect(page.locator('//h1')).toHaveText('Найдите идеального фрилансера — быстро и легко');
  });

  test('Check url main page after page reload', async ({ page }) => {
    await page.goto(url);
    await expect(page).toHaveURL(url);
    await page.reload();
    await expect(page).toHaveURL(url);
  });
});
