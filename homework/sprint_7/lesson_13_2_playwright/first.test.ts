import * as test from 'node:test';

describe('Check main page', () => {
  const url = 'https://freelance.quality-academy.ru';
  test('Check url main page', async ({ page }) => {
    await page.goto(url);
    await expect(page.url()).toHaveURL(url);
  });

  test('Check title main page', async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole('heading', { name: 'Тренажерка для QA' }).toBeVisible());
    await expect(page.locator('//h1').toHaveText('Найдите идеального фрилансера — быстро и легко'));
  });

  test('Check url main page after page reload', async ({ page }) => {
    await page.goto(url);
    await expect(page.url()).toHaveURL(url);
    await page.reload();
    await expect(page.url()).toHaveURL(url);
  });
});
