import { expect, test } from '@playwright/test';

test.describe('Известный баг', () => {
  test.describe.configure({ retries: 2 });
  // Тест помечен как .fail() — считается пройденным.Ретрай не выполняется, тк Playwright игнорирует.fail()
  test.fail('кнопка пока не работает', async ({ page }) => {
    await page.goto('...');
    await expect(page.locator('...')).toBeVisible();
  });
});
