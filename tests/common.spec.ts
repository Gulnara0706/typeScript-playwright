import { expect, test } from '@playwright/test';
import { Header } from './pages/components/Header.js';

test.describe('Проверка хедера на главной странице', () => {
  const url = 'https://freelance.quality-academy.ru/';

  test.only('Проверка элементов хедера на главной странице', async ({ page }) => {
    await page.goto(url);
    const header = new Header(page);
    await expect(header.logo).toBeVisible();
    await expect(header.currency).toBeVisible();
    await expect(header.language).toBeVisible();
    await expect(header.dropDownListCurrencyRub).toBeVisible();
    await expect(header.dropDownListLanguageEn).toBeVisible();
    await expect(header.dropDownListLanguageRu).toBeVisible();
    await expect(header.btnLogin).toBeVisible();
    await expect(header.btnMenu).toBeVisible();
  });
});
