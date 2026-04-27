import { expect, test } from '@playwright/test';
test('Поле "Поиск любой услуги" содержит введенный текст после перезагрузки страницы', async ({
  page,
}) => {
  await page.goto('https://freelance.quality-academy.ru/');
  await page.getByTestId('home__hero-search-input').click();
  await page.getByTestId('home__hero-search-input').fill('test_text_123');
  await page.reload();
  await expect(page.getByTestId('home__hero-search-input')).toHaveText('test_text_123');
});
test('Отображения хидера с текстом "Наши услуги"', async ({ page }) => {
  await page.goto('https://freelance.quality-academy.ru/services?category=ai-services');
  await expect(page.getByRole('heading', { name: 'Нaши услуги' })).toBeVisible();
});
